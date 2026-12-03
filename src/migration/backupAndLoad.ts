import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { isSafeUid } from '../server/auth.ts';
import { parseLegacyJsonBundle } from './migrationEngine.ts';
import type {
  BackupFileRecord,
  BackupManifest,
  LegacyJsonBundle,
  LegacyPdfManifestEntry,
} from './types.ts';

export function computeFileSha256(filePath: string): string {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export interface DiscoveredJsonSources {
  dbJsonPaths: string[];
  pdfManifestPaths: Array<{ filePath: string; directoryUid?: string }>;
}

/**
 * Discovers legacy JSON persistence files on disk without mutating or deleting them.
 */
export function discoverLegacyJsonSources(options: {
  projectRoot: string;
  explicitInputPath?: string;
  pdfCacheDir?: string;
}): DiscoveredJsonSources {
  const dbJsonPaths: string[] = [];
  const pdfManifestPaths: Array<{ filePath: string; directoryUid?: string }> = [];

  if (options.explicitInputPath) {
    const resolved = path.resolve(options.explicitInputPath);
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      dbJsonPaths.push(resolved);
    }
  } else {
    const defaultDbCandidates = [
      path.join(options.projectRoot, 'data', 'db.json'),
      path.join(options.projectRoot, 'data', 'store.json'),
      path.join(options.projectRoot, 'data', 'mythosforge-db.json'),
    ];
    for (const candidate of defaultDbCandidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        dbJsonPaths.push(candidate);
      }
    }
  }

  // Scan repo data/pdfs and optional runtime pdfCacheDir for manifest.json files
  const pdfRoots = [
    path.join(options.projectRoot, 'data', 'pdfs'),
    options.pdfCacheDir ? path.resolve(options.pdfCacheDir) : null,
  ].filter((p): p is string => Boolean(p));

  const seenManifests = new Set<string>();
  for (const rootDir of pdfRoots) {
    if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) continue;
    const flatManifest = path.join(rootDir, 'manifest.json');
    if (fs.existsSync(flatManifest) && !seenManifests.has(flatManifest)) {
      seenManifests.add(flatManifest);
      pdfManifestPaths.push({ filePath: flatManifest });
    }
    for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const nestedManifest = path.join(rootDir, entry.name, 'manifest.json');
      if (fs.existsSync(nestedManifest) && !seenManifests.has(nestedManifest)) {
        seenManifests.add(nestedManifest);
        pdfManifestPaths.push({
          filePath: nestedManifest,
          directoryUid: isSafeUid(entry.name) ? entry.name : undefined,
        });
      }
    }
  }

  return { dbJsonPaths, pdfManifestPaths };
}

/**
 * Copies every discovered JSON source file verbatim into a timestamped backup
 * directory and verifies SHA-256 checksums before returning. Original files are
 * NEVER modified or deleted.
 */
export function createVerifiedBackup(options: {
  runId: string;
  backupRootDir: string;
  sourceFiles: string[];
}): BackupManifest {
  const backupDir = path.resolve(options.backupRootDir, options.runId);
  const sourcesDir = path.join(backupDir, 'sources');
  fs.mkdirSync(sourcesDir, { recursive: true });

  const files: BackupFileRecord[] = [];
  let allVerified = true;

  for (let i = 0; i < options.sourceFiles.length; i++) {
    const originalPath = path.resolve(options.sourceFiles[i]);
    if (!fs.existsSync(originalPath)) continue;
    const originalSha = computeFileSha256(originalPath);
    const stat = fs.statSync(originalPath);
    const safeName = `${String(i + 1).padStart(2, '0')}-${path.basename(originalPath)}`;
    const backupPath = path.join(sourcesDir, safeName);

    fs.copyFileSync(originalPath, backupPath);
    const copiedSha = computeFileSha256(backupPath);
    if (copiedSha !== originalSha) {
      allVerified = false;
    }

    files.push({
      originalPath,
      backupPath,
      sizeBytes: stat.size,
      sha256: copiedSha,
    });
  }

  const manifest: BackupManifest = {
    runId: options.runId,
    createdAt: new Date().toISOString(),
    backupDir,
    verified: allVerified,
    files,
  };

  fs.writeFileSync(
    path.join(backupDir, 'backup-manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf-8'
  );

  return manifest;
}

/**
 * Verifies every file listed in a BackupManifest against its recorded SHA-256 hash.
 */
export function verifyBackupManifest(manifest: BackupManifest): {
  valid: boolean;
  mismatches: string[];
} {
  const mismatches: string[] = [];
  for (const file of manifest.files) {
    if (!fs.existsSync(file.backupPath)) {
      mismatches.push(`Missing backup file: ${file.backupPath}`);
      continue;
    }
    const actual = computeFileSha256(file.backupPath);
    if (actual !== file.sha256) {
      mismatches.push(`Checksum mismatch for ${file.backupPath}`);
    }
  }
  return { valid: mismatches.length === 0, mismatches };
}

/**
 * Restores original JSON source files from a verified BackupManifest.
 */
export function restoreJsonFilesFromBackup(manifest: BackupManifest): {
  restoredFiles: string[];
  errors: string[];
} {
  const check = verifyBackupManifest(manifest);
  if (!check.valid) {
    return { restoredFiles: [], errors: check.mismatches };
  }
  const restoredFiles: string[] = [];
  const errors: string[] = [];
  for (const file of manifest.files) {
    try {
      fs.mkdirSync(path.dirname(file.originalPath), { recursive: true });
      fs.copyFileSync(file.backupPath, file.originalPath);
      restoredFiles.push(file.originalPath);
    } catch (err) {
      errors.push(
        `Failed to restore ${file.originalPath}: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }
  return { restoredFiles, errors };
}

/**
 * Loads and merges all discovered legacy JSON stores and PDF manifests into one
 * LegacyJsonBundle for migration planning.
 */
export function loadCombinedLegacyBundleFromDisk(
  sources: DiscoveredJsonSources
): LegacyJsonBundle {
  const merged: LegacyJsonBundle = {
    sourceLabel:
      [
        ...sources.dbJsonPaths,
        ...sources.pdfManifestPaths.map((p) => p.filePath),
      ].join(', ') || 'empty-workspace-sources',
    characters: [],
    campaigns: [],
    maps: [],
    combatRooms: [],
    homebrew: [],
    customSheets: [],
    sourcebookPdfs: [],
  };

  for (const dbPath of sources.dbJsonPaths) {
    const raw = JSON.parse(fs.readFileSync(dbPath, 'utf-8')) as Record<string, unknown>;
    const parsed = parseLegacyJsonBundle(raw, dbPath);
    merged.characters.push(...parsed.characters);
    merged.campaigns.push(...parsed.campaigns);
    merged.maps.push(...parsed.maps);
    merged.combatRooms.push(...parsed.combatRooms);
    merged.homebrew.push(...parsed.homebrew);
    merged.customSheets.push(...parsed.customSheets);
    merged.sourcebookPdfs.push(...parsed.sourcebookPdfs);
  }

  for (const item of sources.pdfManifestPaths) {
    const raw = JSON.parse(fs.readFileSync(item.filePath, 'utf-8')) as Record<
      string,
      Record<string, unknown>
    >;
    if (!raw || typeof raw !== 'object') continue;
    for (const [bookId, meta] of Object.entries(raw)) {
      if (!meta || typeof meta !== 'object') continue;
      const entry: LegacyPdfManifestEntry = {
        bookId,
        fileName: String(meta.fileName || `${bookId}.pdf`),
        sizeBytes: Number(meta.sizeBytes) || 0,
        uploadedAt: typeof meta.uploadedAt === 'string' ? meta.uploadedAt : undefined,
        ownerUid:
          typeof meta.ownerUid === 'string'
            ? meta.ownerUid
            : item.directoryUid,
        sourcePath: item.filePath,
      };
      merged.sourcebookPdfs.push(entry);
    }
  }

  return merged;
}
