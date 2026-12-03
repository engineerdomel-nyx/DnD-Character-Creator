import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createVerifiedBackup,
  discoverLegacyJsonSources,
  loadCombinedLegacyBundleFromDisk,
  restoreJsonFilesFromBackup,
  verifyBackupManifest,
} from '../src/migration/backupAndLoad.ts';
import {
  buildMigrationPlan,
  executeMigrationPlan,
  executeMigrationRollback,
  formatMigrationReportMarkdown,
  InMemoryMigrationTarget,
} from '../src/migration/migrationEngine.ts';
import type {
  BackupManifest,
  ConflictPolicy,
  RollbackManifest,
} from '../src/migration/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function parseCliArgs(argv: string[]) {
  const args: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const eqIdx = token.indexOf('=');
    if (eqIdx !== -1) {
      args[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
    } else if (argv[i + 1] && !argv[i + 1].startsWith('--')) {
      args[token.slice(2)] = argv[i + 1];
      i += 1;
    } else {
      args[token.slice(2)] = 'true';
    }
  }
  return args;
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  const mode = (args.mode || 'dry-run').toLowerCase();
  const backupRoot = path.resolve(PROJECT_ROOT, args['backup-root'] || 'backups');
  const conflictPolicy: ConflictPolicy = args.conflict === 'update' ? 'update' : 'skip';
  const runId =
    args['run-id'] ||
    `migration-${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;

  if (mode === 'rollback') {
    const rollbackManifestPath = args['rollback-manifest'];
    if (!rollbackManifestPath) {
      console.error('Missing required --rollback-manifest <path> for rollback mode.');
      process.exit(1);
    }
    const manifest = JSON.parse(
      fs.readFileSync(path.resolve(rollbackManifestPath), 'utf-8')
    ) as RollbackManifest;

    // 1. Verify and optionally restore original JSON backup files if requested
    if (manifest.backupDir) {
      const backupManifestPath = path.join(manifest.backupDir, 'backup-manifest.json');
      if (fs.existsSync(backupManifestPath)) {
        const backupManifest = JSON.parse(
          fs.readFileSync(backupManifestPath, 'utf-8')
        ) as BackupManifest;
        const check = verifyBackupManifest(backupManifest);
        if (!check.valid) {
          console.error('Backup integrity check FAILED:', check.mismatches);
          process.exit(1);
        }
        if (args['restore-json'] === 'true') {
          const restored = restoreJsonFilesFromBackup(backupManifest);
          console.log('Restored original JSON files:', restored.restoredFiles);
          if (restored.errors.length > 0) {
            console.error('Restore errors:', restored.errors);
            process.exit(1);
          }
        }
      }
    }

    // 2. If a snapshot file is provided, execute and verify document rollback against it
    if (args['target-snapshot']) {
      const snapshotPath = path.resolve(args['target-snapshot']);
      const existingDocs = JSON.parse(
        fs.readFileSync(snapshotPath, 'utf-8')
      ) as Record<string, Record<string, unknown>>;
      const target = new InMemoryMigrationTarget(existingDocs);
      const res = await executeMigrationRollback(target, manifest);
      fs.writeFileSync(
        snapshotPath,
        JSON.stringify(target.snapshot(), null, 2),
        'utf-8'
      );
      console.log(JSON.stringify(res, null, 2));
      process.exit(res.verified ? 0 : 1);
    }

    console.log(
      `Rollback manifest ${manifest.runId} verified (${manifest.operations.length} inverse operations ready). Pass --restore-json=true to restore original JSON files or execute executeMigrationRollback() against your Firestore target.`
    );
    return;
  }

  // Discover legacy JSON sources (NEVER deletes or edits original JSON files)
  const sources = discoverLegacyJsonSources({
    projectRoot: PROJECT_ROOT,
    explicitInputPath: args.input,
    pdfCacheDir: args['pdf-dir'] || process.env.MYTHOSFORGE_PDF_DIR,
  });

  const allSourceFiles = [
    ...sources.dbJsonPaths,
    ...sources.pdfManifestPaths.map((p) => p.filePath),
  ];

  // Always create SHA-256 verified backup before planning/migrating
  const backup = createVerifiedBackup({
    runId,
    backupRootDir: backupRoot,
    sourceFiles: allSourceFiles,
  });
  if (!backup.verified) {
    console.error('Aborting: Pre-migration backup checksum verification failed.');
    process.exit(1);
  }

  if (mode === 'backup') {
    console.log(
      `Verified backup created at ${backup.backupDir} (${backup.files.length} files, SHA-256 verified).`
    );
    return;
  }

  if (mode !== 'dry-run') {
    console.error(
      `Unsupported mode "${mode}". Live server-wide Admin SDK migration requires confirming GCP project ownership first; run --mode=dry-run or use ClientFirestoreMigrationTarget for authenticated user-scoped migration.`
    );
    process.exit(1);
  }

  const bundle = loadCombinedLegacyBundleFromDisk(sources);
  const plan = buildMigrationPlan(bundle);

  // Load optional existing target snapshot to test re-runs/conflicts safely
  const snapshotPath = args['target-snapshot']
    ? path.resolve(args['target-snapshot'])
    : null;
  const initialDocs =
    snapshotPath && fs.existsSync(snapshotPath)
      ? (JSON.parse(fs.readFileSync(snapshotPath, 'utf-8')) as Record<
          string,
          Record<string, unknown>
        >)
      : undefined;

  const target = new InMemoryMigrationTarget(initialDocs);

  // Pass 1: Execute migration plan against dry-run target
  const { report, rollbackManifest } = await executeMigrationPlan(plan, target, {
    runId,
    mode: 'dry-run',
    conflictPolicy,
    backupDir: backup.backupDir,
  });
  report.backup = backup;

  // Pass 2: Re-run immediately to prove strict idempotency (zero duplicates!)
  const secondPass = await executeMigrationPlan(plan, target, {
    runId: `${runId}-idempotency-check`,
    mode: 'dry-run',
    conflictPolicy,
    backupDir: backup.backupDir,
  });
  const idempotentOk =
    secondPass.report.totals.docsCreated === 0 &&
    secondPass.report.totals.docsUpdated === 0 &&
    secondPass.report.totals.docsFailed === 0;
  report.integrity.checks.push({
    name: 'idempotency_repeat_run_zero_duplicates',
    passed: idempotentOk,
    details: idempotentOk
      ? `Second pass skipped all ${secondPass.report.totals.docsUnchangedSkipped} documents with 0 created and 0 updated.`
      : `Second pass was not idempotent (created=${secondPass.report.totals.docsCreated}, updated=${secondPass.report.totals.docsUpdated}).`,
  });
  report.integrity.passed = report.integrity.checks.every((c) => c.passed);

  // Write reports and rollback manifest inside backup directory
  fs.writeFileSync(
    path.join(backup.backupDir, 'migration-report.json'),
    JSON.stringify(report, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(backup.backupDir, 'migration-report.md'),
    formatMigrationReportMarkdown(report),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(backup.backupDir, 'unresolved-records.json'),
    JSON.stringify(report.unresolvedRecords, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(backup.backupDir, 'rollback-manifest.json'),
    JSON.stringify(rollbackManifest, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(backup.backupDir, 'simulated-firestore-snapshot.json'),
    JSON.stringify(target.snapshot(), null, 2),
    'utf-8'
  );

  if (snapshotPath) {
    fs.writeFileSync(
      snapshotPath,
      JSON.stringify(target.snapshot(), null, 2),
      'utf-8'
    );
  }

  console.log(formatMigrationReportMarkdown(report));
  console.log(`Artifacts written to: ${backup.backupDir}`);
  process.exit(report.integrity.passed ? 0 : 1);
}

main().catch((err) => {
  console.error('Migration CLI failed:', err);
  process.exit(1);
});
