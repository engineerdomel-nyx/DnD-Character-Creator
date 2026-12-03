import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import {
  MAX_PDF_UPLOAD_BYTES,
  sanitizePdfFilename,
  validatePdfUploadHeaderAndSize,
} from '../engine/sourcebookPdfGenerator.ts';
import {
  getFirebaseAdminApp,
  isSafeUid,
  loadFirebaseStorageBucket,
  resolveUserPdfPaths,
} from './auth.ts';

export interface UploadedPdfMeta {
  fileName: string;
  sizeBytes: number;
  uploadedAt: string;
  ownerUid: string;
  storageBackend?: 'gcs' | 'local-disk';
  storageObjectPath?: string;
}

export interface PdfReadStreamResult {
  stream: NodeJS.ReadableStream;
  sizeBytes: number;
  meta: UploadedPdfMeta;
}

export interface SourcebookPdfStorageAdapter {
  readonly backendName: 'gcs' | 'local-disk';
  readonly bucketName?: string;
  listUserPdfs(uid: string): Promise<Record<string, UploadedPdfMeta>>;
  getUserPdfMeta(uid: string, bookId: string): Promise<UploadedPdfMeta | null>;
  openUserPdfReadStream(uid: string, bookId: string): Promise<PdfReadStreamResult | null>;
  putUserPdfFromFile(
    uid: string,
    bookId: string,
    tempFilePath: string,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta>;
  putUserPdfBuffer(
    uid: string,
    bookId: string,
    buf: Buffer,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta>;
  deleteUserPdf(uid: string, bookId: string): Promise<boolean>;
  getUserUsedBytes(uid: string, excludingBookId?: string): Promise<number>;
}

/**
 * Minimal structural interface matching `@google-cloud/storage` File/Bucket
 * returned by `firebase-admin/storage`, enabling zero-network unit tests.
 */
export interface GcsFileMetadataLike {
  size?: string | number;
  contentType?: string;
  updated?: string;
  timeCreated?: string;
  metadata?: Record<string, string | number | boolean | null | undefined>;
}

export interface GcsFileLike {
  name: string;
  metadata?: GcsFileMetadataLike;
  exists(): Promise<[boolean]>;
  getMetadata(): Promise<[GcsFileMetadataLike]>;
  createReadStream(): NodeJS.ReadableStream;
  createWriteStream(options?: {
    resumable?: boolean;
    contentType?: string;
    metadata?: {
      contentType?: string;
      cacheControl?: string;
      metadata?: Record<string, string>;
    };
  }): NodeJS.WritableStream;
  save(
    data: Buffer,
    options?: {
      resumable?: boolean;
      contentType?: string;
      metadata?: {
        contentType?: string;
        cacheControl?: string;
        metadata?: Record<string, string>;
      };
    }
  ): Promise<void>;
  delete(options?: { ignoreNotFound?: boolean }): Promise<unknown>;
}

export interface GcsBucketLike {
  name: string;
  file(objectPath: string): GcsFileLike;
  getFiles(options: { prefix: string }): Promise<[GcsFileLike[]]>;
}

const GCS_USER_PREFIX_RE = /^users\/([a-zA-Z0-9_-]{1,128})\/sourcebooks\/([a-z0-9-]+)\.pdf$/;

/**
 * Builds the strict Cloud Storage object key matching `storage.rules`:
 * `users/{uid}/sourcebooks/{bookId}.pdf`.
 */
export function buildUserPdfGcsObjectPath(
  uid: string,
  bookId: string,
  validBookIds: ReadonlySet<string>
): string | null {
  if (!isSafeUid(uid)) return null;
  if (!validBookIds.has(bookId)) return null;
  if (!/^[a-z0-9-]+$/i.test(bookId)) return null;
  return `users/${uid}/sourcebooks/${bookId}.pdf`;
}

function parseMetaFromGcsFile(
  fileNamePath: string,
  metadata: GcsFileMetadataLike | undefined,
  expectedUid: string,
  validBookIds: ReadonlySet<string>
): { bookId: string; meta: UploadedPdfMeta } | null {
  const match = GCS_USER_PREFIX_RE.exec(fileNamePath);
  if (!match) return null;
  const [, pathUid, bookId] = match;
  if (pathUid !== expectedUid || !validBookIds.has(bookId)) return null;

  const custom = metadata?.metadata ?? {};
  const recordedOwner =
    typeof custom.ownerUid === 'string' && custom.ownerUid.trim()
      ? custom.ownerUid.trim()
      : undefined;

  // Fail closed if custom metadata explicitly declares a different owner
  if (recordedOwner && recordedOwner !== expectedUid) {
    return null;
  }

  const sizeBytes = Number(metadata?.size ?? 0);
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) return null;

  const rawFileName =
    typeof custom.fileName === 'string' && custom.fileName.trim()
      ? custom.fileName.trim()
      : `${bookId}.pdf`;
  const uploadedAt =
    typeof custom.uploadedAt === 'string' && custom.uploadedAt.trim()
      ? custom.uploadedAt.trim()
      : typeof metadata?.updated === 'string'
        ? metadata.updated
        : typeof metadata?.timeCreated === 'string'
          ? metadata.timeCreated
          : new Date().toISOString();

  return {
    bookId,
    meta: {
      fileName: sanitizePdfFilename(rawFileName),
      sizeBytes: Math.floor(sizeBytes),
      uploadedAt,
      ownerUid: expectedUid,
      storageBackend: 'gcs',
      storageObjectPath: fileNamePath,
    },
  };
}

/**
 * Persistent Google Cloud Storage adapter for per-user sourcebook PDFs.
 * Stores objects exclusively at `users/{uid}/sourcebooks/{bookId}.pdf` with
 * explicit `ownerUid` metadata checks and streaming uploads (no 150 MB RAM buffering
 * and zero reliance on ephemeral Cloud Run disk).
 */
export class GcsPdfStorageAdapter implements SourcebookPdfStorageAdapter {
  readonly backendName = 'gcs' as const;
  readonly bucketName: string;
  private readonly validBookIds: ReadonlySet<string>;
  private readonly getBucket: () => Promise<GcsBucketLike>;

  constructor(options: {
    bucketName: string;
    validBookIds: ReadonlySet<string>;
    bucket?: GcsBucketLike;
  }) {
    this.bucketName = options.bucketName;
    this.validBookIds = options.validBookIds;
    if (options.bucket) {
      const injected = options.bucket;
      this.getBucket = async () => injected;
    } else {
      const targetBucketName = options.bucketName;
      this.getBucket = async () => {
        const app = getFirebaseAdminApp();
        if (!app) {
          throw new Error(
            'Firebase Admin app is not initialized; set FIREBASE_PROJECT_ID and MYTHOSFORGE_PDF_BUCKET.'
          );
        }
        const { getStorage } = await import('firebase-admin/storage');
        return getStorage(app).bucket(targetBucketName) as unknown as GcsBucketLike;
      };
    }
  }

  async listUserPdfs(uid: string): Promise<Record<string, UploadedPdfMeta>> {
    if (!isSafeUid(uid)) return {};
    const bucket = await this.getBucket();
    const prefix = `users/${uid}/sourcebooks/`;
    const [files] = await bucket.getFiles({ prefix });
    const out: Record<string, UploadedPdfMeta> = {};

    for (const file of files) {
      let meta = file.metadata;
      if (!meta || meta.size === undefined) {
        try {
          const [fetched] = await file.getMetadata();
          meta = fetched;
        } catch {
          continue;
        }
      }
      const parsed = parseMetaFromGcsFile(file.name, meta, uid, this.validBookIds);
      if (parsed) {
        out[parsed.bookId] = parsed.meta;
      }
    }
    return out;
  }

  async getUserPdfMeta(uid: string, bookId: string): Promise<UploadedPdfMeta | null> {
    const objectPath = buildUserPdfGcsObjectPath(uid, bookId, this.validBookIds);
    if (!objectPath) return null;
    const bucket = await this.getBucket();
    const file = bucket.file(objectPath);
    const [exists] = await file.exists();
    if (!exists) return null;
    const [metadata] = await file.getMetadata();
    const parsed = parseMetaFromGcsFile(objectPath, metadata, uid, this.validBookIds);
    return parsed ? parsed.meta : null;
  }

  async openUserPdfReadStream(
    uid: string,
    bookId: string
  ): Promise<PdfReadStreamResult | null> {
    const objectPath = buildUserPdfGcsObjectPath(uid, bookId, this.validBookIds);
    if (!objectPath) return null;
    const bucket = await this.getBucket();
    const file = bucket.file(objectPath);
    const [exists] = await file.exists();
    if (!exists) return null;
    const [metadata] = await file.getMetadata();
    const parsed = parseMetaFromGcsFile(objectPath, metadata, uid, this.validBookIds);
    if (!parsed) return null;
    return {
      stream: file.createReadStream(),
      sizeBytes: parsed.meta.sizeBytes,
      meta: parsed.meta,
    };
  }

  async putUserPdfFromFile(
    uid: string,
    bookId: string,
    tempFilePath: string,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta> {
    const objectPath = buildUserPdfGcsObjectPath(uid, bookId, this.validBookIds);
    if (!objectPath) {
      throw new Error('Invalid user UID or sourcebook ID for Cloud Storage upload.');
    }
    const stat = await fs.promises.stat(tempFilePath);
    const safeName = sanitizePdfFilename(meta.fileName || `${bookId}.pdf`);
    const uploadedAt = meta.uploadedAt || new Date().toISOString();
    const bucket = await this.getBucket();
    const file = bucket.file(objectPath);

    const writeStream = file.createWriteStream({
      resumable: stat.size > 5 * 1024 * 1024,
      contentType: 'application/pdf',
      metadata: {
        contentType: 'application/pdf',
        cacheControl: 'private, no-store, no-cache, must-revalidate',
        metadata: {
          ownerUid: uid,
          bookId,
          fileName: safeName,
          uploadedAt,
        },
      },
    });

    await pipeline(fs.createReadStream(tempFilePath), writeStream);

    return {
      fileName: safeName,
      sizeBytes: stat.size,
      uploadedAt,
      ownerUid: uid,
      storageBackend: 'gcs',
      storageObjectPath: objectPath,
    };
  }

  async putUserPdfBuffer(
    uid: string,
    bookId: string,
    buf: Buffer,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta> {
    const objectPath = buildUserPdfGcsObjectPath(uid, bookId, this.validBookIds);
    if (!objectPath) {
      throw new Error('Invalid user UID or sourcebook ID for Cloud Storage upload.');
    }
    const safeName = sanitizePdfFilename(meta.fileName || `${bookId}.pdf`);
    const uploadedAt = meta.uploadedAt || new Date().toISOString();
    const bucket = await this.getBucket();
    const file = bucket.file(objectPath);

    await file.save(buf, {
      resumable: false,
      contentType: 'application/pdf',
      metadata: {
        contentType: 'application/pdf',
        cacheControl: 'private, no-store, no-cache, must-revalidate',
        metadata: {
          ownerUid: uid,
          bookId,
          fileName: safeName,
          uploadedAt,
        },
      },
    });

    return {
      fileName: safeName,
      sizeBytes: buf.length,
      uploadedAt,
      ownerUid: uid,
      storageBackend: 'gcs',
      storageObjectPath: objectPath,
    };
  }

  async deleteUserPdf(uid: string, bookId: string): Promise<boolean> {
    const objectPath = buildUserPdfGcsObjectPath(uid, bookId, this.validBookIds);
    if (!objectPath) return false;
    const bucket = await this.getBucket();
    const file = bucket.file(objectPath);
    const [exists] = await file.exists();
    if (!exists) return false;
    const [metadata] = await file.getMetadata();
    const parsed = parseMetaFromGcsFile(objectPath, metadata, uid, this.validBookIds);
    if (!parsed) {
      throw new Error('Cannot delete a file owned by another user.');
    }
    await file.delete({ ignoreNotFound: true });
    return true;
  }

  async getUserUsedBytes(uid: string, excludingBookId?: string): Promise<number> {
    const list = await this.listUserPdfs(uid);
    let total = 0;
    for (const [bookId, meta] of Object.entries(list)) {
      if (bookId !== excludingBookId && Number.isFinite(meta.sizeBytes)) {
        total += meta.sizeBytes;
      }
    }
    return total;
  }
}

/**
 * Local filesystem fallback adapter for development, offline testing, and
 * environments without Cloud Storage IAM. Strictly confines paths per UID.
 */
export class LocalDiskPdfStorageAdapter implements SourcebookPdfStorageAdapter {
  readonly backendName = 'local-disk' as const;
  private readonly pdfsDir: string;
  private readonly validBookIds: ReadonlySet<string>;
  private readonly probeBookId: string;

  constructor(options: {
    pdfsDir: string;
    validBookIds: ReadonlySet<string>;
    probeBookId?: string;
  }) {
    this.pdfsDir = path.resolve(options.pdfsDir);
    this.validBookIds = options.validBookIds;
    this.probeBookId = options.probeBookId ?? Array.from(options.validBookIds)[0] ?? 'rb-5e14-phb';
  }

  private resolvePaths(uid: string, bookId: string) {
    return resolveUserPdfPaths(this.pdfsDir, uid, bookId, this.validBookIds);
  }

  private async loadManifest(uid: string): Promise<Record<string, UploadedPdfMeta>> {
    const probe = this.resolvePaths(uid, this.probeBookId);
    if (!probe) return {};
    try {
      const raw = await fs.promises.readFile(probe.manifestPath, 'utf-8');
      const parsed = JSON.parse(raw) as Record<string, UploadedPdfMeta>;
      const clean: Record<string, UploadedPdfMeta> = {};
      for (const [bookId, meta] of Object.entries(parsed)) {
        const paths = this.resolvePaths(uid, bookId);
        if (
          paths &&
          fs.existsSync(paths.pdfPath) &&
          meta &&
          typeof meta.fileName === 'string' &&
          (!meta.ownerUid || meta.ownerUid === uid)
        ) {
          clean[bookId] = {
            ...meta,
            ownerUid: uid,
            storageBackend: 'local-disk',
          };
        }
      }
      return clean;
    } catch {
      return {};
    }
  }

  private async saveManifest(
    uid: string,
    manifest: Record<string, UploadedPdfMeta>
  ): Promise<void> {
    const probe = this.resolvePaths(uid, this.probeBookId);
    if (!probe) return;
    await fs.promises.mkdir(probe.userDir, { recursive: true });
    await fs.promises.writeFile(
      probe.manifestPath,
      JSON.stringify(manifest, null, 2),
      'utf-8'
    );
  }

  async listUserPdfs(uid: string): Promise<Record<string, UploadedPdfMeta>> {
    return this.loadManifest(uid);
  }

  async getUserPdfMeta(uid: string, bookId: string): Promise<UploadedPdfMeta | null> {
    const manifest = await this.loadManifest(uid);
    return manifest[bookId] ?? null;
  }

  async openUserPdfReadStream(
    uid: string,
    bookId: string
  ): Promise<PdfReadStreamResult | null> {
    const paths = this.resolvePaths(uid, bookId);
    if (!paths) return null;
    const manifest = await this.loadManifest(uid);
    const meta = manifest[bookId];
    if (!meta || meta.ownerUid !== uid || !fs.existsSync(paths.pdfPath)) {
      return null;
    }
    const stat = await fs.promises.stat(paths.pdfPath);
    return {
      stream: fs.createReadStream(paths.pdfPath),
      sizeBytes: stat.size,
      meta: { ...meta, sizeBytes: stat.size },
    };
  }

  async putUserPdfFromFile(
    uid: string,
    bookId: string,
    tempFilePath: string,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta> {
    const paths = this.resolvePaths(uid, bookId);
    if (!paths) {
      throw new Error('Invalid user UID or sourcebook ID.');
    }
    await fs.promises.mkdir(paths.userDir, { recursive: true });
    const stat = await fs.promises.stat(tempFilePath);
    try {
      await fs.promises.rename(tempFilePath, paths.pdfPath);
    } catch {
      await fs.promises.copyFile(tempFilePath, paths.pdfPath);
      await fs.promises.unlink(tempFilePath).catch(() => {});
    }

    const storedMeta: UploadedPdfMeta = {
      fileName: sanitizePdfFilename(meta.fileName || `${bookId}.pdf`),
      sizeBytes: stat.size,
      uploadedAt: meta.uploadedAt || new Date().toISOString(),
      ownerUid: uid,
      storageBackend: 'local-disk',
    };
    const manifest = await this.loadManifest(uid);
    manifest[bookId] = storedMeta;
    await this.saveManifest(uid, manifest);
    return storedMeta;
  }

  async putUserPdfBuffer(
    uid: string,
    bookId: string,
    buf: Buffer,
    meta: UploadedPdfMeta
  ): Promise<UploadedPdfMeta> {
    const paths = this.resolvePaths(uid, bookId);
    if (!paths) {
      throw new Error('Invalid user UID or sourcebook ID.');
    }
    await fs.promises.mkdir(paths.userDir, { recursive: true });
    await fs.promises.writeFile(paths.pdfPath, buf);

    const storedMeta: UploadedPdfMeta = {
      fileName: sanitizePdfFilename(meta.fileName || `${bookId}.pdf`),
      sizeBytes: buf.length,
      uploadedAt: meta.uploadedAt || new Date().toISOString(),
      ownerUid: uid,
      storageBackend: 'local-disk',
    };
    const manifest = await this.loadManifest(uid);
    manifest[bookId] = storedMeta;
    await this.saveManifest(uid, manifest);
    return storedMeta;
  }

  async deleteUserPdf(uid: string, bookId: string): Promise<boolean> {
    const paths = this.resolvePaths(uid, bookId);
    if (!paths) return false;
    const manifest = await this.loadManifest(uid);
    if (manifest[bookId] && manifest[bookId].ownerUid !== uid) {
      throw new Error('Cannot delete a file owned by another user.');
    }
    let deleted = false;
    if (fs.existsSync(paths.pdfPath)) {
      await fs.promises.unlink(paths.pdfPath);
      deleted = true;
    }
    if (manifest[bookId]) {
      delete manifest[bookId];
      await this.saveManifest(uid, manifest);
      deleted = true;
    }
    return deleted;
  }

  async getUserUsedBytes(uid: string, excludingBookId?: string): Promise<number> {
    const manifest = await this.loadManifest(uid);
    let total = 0;
    for (const [bookId, meta] of Object.entries(manifest)) {
      if (bookId !== excludingBookId && Number.isFinite(meta.sizeBytes)) {
        total += meta.sizeBytes;
      }
    }
    return total;
  }
}

export function createSourcebookPdfStorageAdapter(options: {
  pdfsDir: string;
  validBookIds: ReadonlySet<string>;
  explicitPdfsDirProvided?: boolean;
  customAdapter?: SourcebookPdfStorageAdapter;
  bucketOverride?: string;
}): SourcebookPdfStorageAdapter {
  if (options.customAdapter) {
    return options.customAdapter;
  }

  const modeEnv = (process.env.MYTHOSFORGE_PDF_STORAGE_BACKEND || '').trim().toLowerCase();
  const bucketName = (options.bucketOverride || loadFirebaseStorageBucket() || '').trim();
  const isCloudRunProduction =
    process.env.NODE_ENV === 'production' &&
    Boolean(process.env.K_SERVICE?.trim() || process.env.MYTHOSFORGE_PDF_BUCKET?.trim());

  const shouldUseGcs =
    modeEnv === 'gcs' ||
    (modeEnv !== 'local' &&
      !options.explicitPdfsDirProvided &&
      isCloudRunProduction &&
      Boolean(bucketName));

  if (shouldUseGcs) {
    if (!bucketName) {
      throw new Error(
        'MYTHOSFORGE_PDF_STORAGE_BACKEND=gcs requires MYTHOSFORGE_PDF_BUCKET or storageBucket in firebase-applet-config.json.'
      );
    }
    return new GcsPdfStorageAdapter({
      bucketName,
      validBookIds: options.validBookIds,
    });
  }

  return new LocalDiskPdfStorageAdapter({
    pdfsDir: options.pdfsDir,
    validBookIds: options.validBookIds,
  });
}

export interface PdfMigrationItemResult {
  uid: string;
  bookId: string;
  sourcePath: string;
  targetObjectPath: string;
  sizeBytes: number;
  status: 'migrated' | 'would-migrate' | 'skipped-exists' | 'skipped-invalid' | 'error';
  reason?: string;
}

export interface PdfMigrationReport {
  dryRun: boolean;
  sourceDir: string;
  targetBackend: 'gcs' | 'local-disk';
  targetBucket?: string;
  scanned: number;
  migrated: number;
  wouldMigrate: number;
  skippedExists: number;
  skippedInvalid: number;
  errors: number;
  items: PdfMigrationItemResult[];
}

/**
 * Idempotent, non-destructive migration helper that copies existing per-UID
 * local sourcebook PDFs into persistent Cloud Storage (`users/{uid}/sourcebooks/{bookId}.pdf`).
 * Never modifies or deletes original local source files.
 */
export async function migrateLocalUserPdfsToStorage(options: {
  sourceDir: string;
  targetAdapter: SourcebookPdfStorageAdapter;
  validBookIds: ReadonlySet<string>;
  dryRun?: boolean;
}): Promise<PdfMigrationReport> {
  const dryRun = options.dryRun !== false;
  const resolvedSource = path.resolve(options.sourceDir);
  const report: PdfMigrationReport = {
    dryRun,
    sourceDir: resolvedSource,
    targetBackend: options.targetAdapter.backendName,
    targetBucket: options.targetAdapter.bucketName,
    scanned: 0,
    migrated: 0,
    wouldMigrate: 0,
    skippedExists: 0,
    skippedInvalid: 0,
    errors: 0,
    items: [],
  };

  if (!fs.existsSync(resolvedSource)) {
    return report;
  }

  const userEntries = await fs.promises.readdir(resolvedSource, { withFileTypes: true });
  for (const userEntry of userEntries) {
    if (!userEntry.isDirectory()) continue;
    const uid = userEntry.name;
    if (!isSafeUid(uid)) continue;

    const userDir = path.join(resolvedSource, uid);
    let manifest: Record<string, Partial<UploadedPdfMeta>> = {};
    const manifestPath = path.join(userDir, 'manifest.json');
    if (fs.existsSync(manifestPath)) {
      try {
        manifest = JSON.parse(await fs.promises.readFile(manifestPath, 'utf-8')) as Record<
          string,
          Partial<UploadedPdfMeta>
        >;
      } catch {
        manifest = {};
      }
    }

    const files = await fs.promises.readdir(userDir, { withFileTypes: true });
    for (const fileEntry of files) {
      if (!fileEntry.isFile() || !fileEntry.name.endsWith('.pdf')) continue;
      report.scanned += 1;
      const bookId = fileEntry.name.slice(0, -'.pdf'.length);
      const sourcePath = path.join(userDir, fileEntry.name);
      const targetObjectPath = buildUserPdfGcsObjectPath(uid, bookId, options.validBookIds);

      if (!targetObjectPath) {
        report.skippedInvalid += 1;
        report.items.push({
          uid,
          bookId,
          sourcePath,
          targetObjectPath: '',
          sizeBytes: 0,
          status: 'skipped-invalid',
          reason: 'Unknown or invalid sourcebook ID.',
        });
        continue;
      }

      try {
        const stat = await fs.promises.stat(sourcePath);
        const headerBuf = Buffer.alloc(16);
        const fh = await fs.promises.open(sourcePath, 'r');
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
          report.skippedInvalid += 1;
          report.items.push({
            uid,
            bookId,
            sourcePath,
            targetObjectPath,
            sizeBytes: stat.size,
            status: 'skipped-invalid',
            reason: validation.error,
          });
          continue;
        }

        const existing = await options.targetAdapter.getUserPdfMeta(uid, bookId);
        if (existing && existing.sizeBytes === stat.size) {
          report.skippedExists += 1;
          report.items.push({
            uid,
            bookId,
            sourcePath,
            targetObjectPath,
            sizeBytes: stat.size,
            status: 'skipped-exists',
            reason: 'Identical file size already exists in destination storage.',
          });
          continue;
        }

        const fileName = sanitizePdfFilename(
          manifest[bookId]?.fileName || `${bookId}.pdf`
        );
        const uploadedAt =
          typeof manifest[bookId]?.uploadedAt === 'string'
            ? manifest[bookId]!.uploadedAt!
            : stat.mtime.toISOString();

        if (dryRun) {
          report.wouldMigrate += 1;
          report.items.push({
            uid,
            bookId,
            sourcePath,
            targetObjectPath,
            sizeBytes: stat.size,
            status: 'would-migrate',
          });
        } else {
          await options.targetAdapter.putUserPdfFromFile(uid, bookId, sourcePath, {
            fileName,
            sizeBytes: stat.size,
            uploadedAt,
            ownerUid: uid,
          });
          report.migrated += 1;
          report.items.push({
            uid,
            bookId,
            sourcePath,
            targetObjectPath,
            sizeBytes: stat.size,
            status: 'migrated',
          });
        }
      } catch (err) {
        report.errors += 1;
        report.items.push({
          uid,
          bookId,
          sourcePath,
          targetObjectPath,
          sizeBytes: 0,
          status: 'error',
          reason: err instanceof Error ? err.message : String(err),
        });
      }
    }
  }

  return report;
}
