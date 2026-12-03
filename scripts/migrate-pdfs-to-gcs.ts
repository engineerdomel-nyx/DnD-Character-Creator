/**
 * Idempotent, Non-Destructive Sourcebook PDF Migration CLI (Local Disk -> GCS)
 *
 * Scans existing per-UID sourcebook PDFs stored on local disk (`{sourceDir}/{uid}/{bookId}.pdf`)
 * and uploads validated PDFs into persistent Google Cloud Storage under
 * `users/{uid}/sourcebooks/{bookId}.pdf` with ownerUid/fileName metadata.
 *
 * Never modifies or deletes original local source files.
 *
 * Usage:
 *   # Dry-run preview (default)
 *   npm run migrate:pdfs-to-gcs -- --source-dir /path/to/mythosforge-pdfs
 *
 *   # Execute migration into staging/production Cloud Storage bucket
 *   FIREBASE_PROJECT_ID=intricate-factor-7drm3 \
 *   MYTHOSFORGE_PDF_BUCKET=intricate-factor-7drm3.firebasestorage.app \
 *   npm run migrate:pdfs-to-gcs -- --source-dir /path/to/mythosforge-pdfs --execute
 */

import os from 'node:os';
import path from 'node:path';
import { OFFICIAL_RULEBOOKS } from '../src/data/compendiumData.ts';
import { loadFirebaseStorageBucket } from '../src/server/auth.ts';
import {
  GcsPdfStorageAdapter,
  migrateLocalUserPdfsToStorage,
} from '../src/server/pdfStorage.ts';

function parseArgs(argv: string[]) {
  const args: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const eq = token.indexOf('=');
    if (eq !== -1) {
      args[token.slice(2, eq)] = token.slice(eq + 1);
    } else if (argv[i + 1] && !argv[i + 1].startsWith('--')) {
      args[token.slice(2)] = argv[i + 1];
      i += 1;
    } else {
      args[token.slice(2)] = true;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const dryRun = args.execute !== true;
  const sourceDir = path.resolve(
    typeof args['source-dir'] === 'string'
      ? args['source-dir']
      : process.env.MYTHOSFORGE_PDF_DIR || path.join(os.tmpdir(), 'mythosforge-pdfs')
  );
  const bucketName =
    (typeof args.bucket === 'string' ? args.bucket : loadFirebaseStorageBucket() || '').trim();

  if (!bucketName) {
    console.error(
      'Missing Cloud Storage bucket. Set MYTHOSFORGE_PDF_BUCKET or pass --bucket <bucket-name>.'
    );
    process.exit(1);
  }

  const validBookIds = new Set(OFFICIAL_RULEBOOKS.map((b) => b.id));
  const targetAdapter = new GcsPdfStorageAdapter({
    bucketName,
    validBookIds,
  });

  const report = await migrateLocalUserPdfsToStorage({
    sourceDir,
    targetAdapter,
    validBookIds,
    dryRun,
  });

  console.log(JSON.stringify(report, null, 2));
  process.exit(report.errors === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('Sourcebook PDF migration failed:', err);
  process.exit(1);
});
