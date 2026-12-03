import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { Readable, Writable } from 'node:stream';
import test from 'node:test';
import { createMythosForgeApp } from '../../server.ts';
import { OFFICIAL_RULEBOOKS } from '../data/compendiumData.ts';
import type { AuthenticatedUser } from './auth.ts';
import {
  buildUserPdfGcsObjectPath,
  GcsPdfStorageAdapter,
  migrateLocalUserPdfsToStorage,
  type GcsBucketLike,
  type GcsFileLike,
  type GcsFileMetadataLike,
} from './pdfStorage.ts';

const VALID_BOOK_IDS = new Set(OFFICIAL_RULEBOOKS.map((b) => b.id));

const aliceUser: AuthenticatedUser = {
  uid: 'uid_alice_gcs',
  email: 'alice@example.com',
  emailVerified: true,
  name: 'Alice',
  isAdmin: false,
};

const bobUser: AuthenticatedUser = {
  uid: 'uid_bob_gcs',
  email: 'bob@example.com',
  emailVerified: true,
  name: 'Bob',
  isAdmin: false,
};

const TOKENS: Record<string, AuthenticatedUser> = {
  'tok-alice': aliceUser,
  'tok-bob': bobUser,
};

const SAMPLE_PDF_1 = Buffer.from(
  '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Title (Alice PHB) >>\nendobj\n%%EOF\n',
  'utf-8'
);

const SAMPLE_PDF_2 = Buffer.from(
  '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Title (Chunked DMG) >>\nendobj\n' +
    'A'.repeat(2048) +
    '\n%%EOF\n',
  'utf-8'
);

/**
 * In-memory GCS bucket test double implementing `GcsBucketLike` so all
 * GCS upload/streaming/listing/delete/isolation/migration paths run deterministically
 * with zero external network credentials.
 */
class InMemoryGcsBucket implements GcsBucketLike {
  readonly name: string;
  readonly objects = new Map<string, { data: Buffer; metadata: GcsFileMetadataLike }>();

  constructor(name = 'intricate-factor-7drm3.firebasestorage.app') {
    this.name = name;
  }

  file(objectPath: string): GcsFileLike {
    const store = this.objects;
    return {
      name: objectPath,
      get metadata() {
        return store.get(objectPath)?.metadata;
      },
      async exists(): Promise<[boolean]> {
        return [store.has(objectPath)];
      },
      async getMetadata(): Promise<[GcsFileMetadataLike]> {
        const entry = store.get(objectPath);
        if (!entry) throw new Error(`Object not found: ${objectPath}`);
        return [entry.metadata];
      },
      createReadStream(): NodeJS.ReadableStream {
        const entry = store.get(objectPath);
        if (!entry) {
          return new Readable({
            read() {
              this.destroy(new Error(`Object not found: ${objectPath}`));
            },
          });
        }
        return Readable.from([entry.data]);
      },
      createWriteStream(options): NodeJS.WritableStream {
        const chunks: Buffer[] = [];
        return new Writable({
          write(chunk, _enc, cb) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            cb();
          },
          final(cb) {
            const full = Buffer.concat(chunks);
            store.set(objectPath, {
              data: full,
              metadata: {
                size: String(full.length),
                contentType: options?.contentType ?? options?.metadata?.contentType ?? 'application/pdf',
                updated: new Date().toISOString(),
                metadata: { ...(options?.metadata?.metadata ?? {}) },
              },
            });
            cb();
          },
        });
      },
      async save(data: Buffer, options): Promise<void> {
        const copy = Buffer.from(data);
        store.set(objectPath, {
          data: copy,
          metadata: {
            size: String(copy.length),
            contentType: options?.contentType ?? options?.metadata?.contentType ?? 'application/pdf',
            updated: new Date().toISOString(),
            metadata: { ...(options?.metadata?.metadata ?? {}) },
          },
        });
      },
      async delete(): Promise<unknown> {
        store.delete(objectPath);
        return [];
      },
    };
  }

  async getFiles(options: { prefix: string }): Promise<[GcsFileLike[]]> {
    const matching: GcsFileLike[] = [];
    for (const key of this.objects.keys()) {
      if (key.startsWith(options.prefix)) {
        matching.push(this.file(key));
      }
    }
    return [matching];
  }
}

test('buildUserPdfGcsObjectPath enforces strict per-UID paths and blocks traversal', () => {
  assert.equal(
    buildUserPdfGcsObjectPath('uid_alice_gcs', 'rb-5e14-phb', VALID_BOOK_IDS),
    'users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf'
  );
  assert.equal(buildUserPdfGcsObjectPath('../escape', 'rb-5e14-phb', VALID_BOOK_IDS), null);
  assert.equal(buildUserPdfGcsObjectPath('uid_alice_gcs', '../etc/passwd', VALID_BOOK_IDS), null);
  assert.equal(buildUserPdfGcsObjectPath('uid_alice_gcs', 'rb-unknown-999', VALID_BOOK_IDS), null);
});

test('HTTP sourcebook routes persist single and chunked PDFs to GCS with strict UID isolation and zero leftover disk files', async () => {
  const stagingTmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-gcs-http-'));
  const bucket = new InMemoryGcsBucket();
  const gcsAdapter = new GcsPdfStorageAdapter({
    bucketName: bucket.name,
    validBookIds: VALID_BOOK_IDS,
    bucket,
  });

  const { app } = createMythosForgeApp({
    verifyToken: async (token) => TOKENS[token] ?? null,
    pdfsDir: stagingTmpDir,
    pdfStorage: gcsAdapter,
    maxUserPdfStorageBytes: 4096,
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // 1. Health endpoint confirms persistent GCS backend is active
    const health = (await (await fetch(`${baseUrl}/api/health`)).json()) as {
      ok: boolean;
      pdfStorage: string;
    };
    assert.equal(health.ok, true);
    assert.equal(health.pdfStorage, 'gcs');

    // 2. Single-request upload stores directly in GCS under users/{uid}/sourcebooks/{bookId}.pdf
    const singleRes = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-phb/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-alice',
        'Content-Type': 'application/pdf',
        'X-File-Name': encodeURIComponent('Alice-PHB.pdf'),
      },
      body: SAMPLE_PDF_1,
    });
    assert.equal(singleRes.status, 201);
    assert.ok(bucket.objects.has('users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf'));
    assert.equal(
      bucket.objects.get('users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf')?.metadata.metadata?.ownerUid,
      aliceUser.uid
    );

    // 3. Three-step chunked upload streams to GCS and removes temporary .part file from ephemeral disk
    const half = Math.floor(SAMPLE_PDF_2.length / 2);
    const chunk0 = SAMPLE_PDF_2.subarray(0, half);
    const chunk1 = SAMPLE_PDF_2.subarray(half);

    const initRes = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf/upload/init`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName: 'Alice-DMG.pdf',
        totalBytes: SAMPLE_PDF_2.length,
        totalChunks: 2,
      }),
    });
    assert.equal(initRes.status, 201);
    const { uploadId } = (await initRes.json()) as { uploadId: string };

    const put0 = await fetch(
      `${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf/upload/${uploadId}/chunk/0`,
      {
        method: 'PUT',
        headers: {
          Authorization: 'Bearer tok-alice',
          'Content-Type': 'application/octet-stream',
        },
        body: chunk0,
      }
    );
    assert.equal(put0.status, 200);

    const put1 = await fetch(
      `${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf/upload/${uploadId}/chunk/1`,
      {
        method: 'PUT',
        headers: {
          Authorization: 'Bearer tok-alice',
          'Content-Type': 'application/octet-stream',
        },
        body: chunk1,
      }
    );
    assert.equal(put1.status, 200);

    const completeRes = await fetch(
      `${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf/upload/${uploadId}/complete`,
      {
        method: 'POST',
        headers: { Authorization: 'Bearer tok-alice' },
      }
    );
    assert.equal(completeRes.status, 201);
    const completeBody = (await completeRes.json()) as {
      uploaded: { storageBackend: string; storageObjectPath: string; sizeBytes: number };
    };
    assert.equal(completeBody.uploaded.storageBackend, 'gcs');
    assert.equal(
      completeBody.uploaded.storageObjectPath,
      'users/uid_alice_gcs/sourcebooks/rb-5e14-dmg.pdf'
    );
    assert.equal(completeBody.uploaded.sizeBytes, SAMPLE_PDF_2.length);

    // Ephemeral disk has ZERO persisted PDFs or leftover .part files
    const aliceDiskDir = path.join(stagingTmpDir, aliceUser.uid);
    const remainingLocalFiles = fs.existsSync(aliceDiskDir)
      ? fs.readdirSync(aliceDiskDir)
      : [];
    assert.deepEqual(remainingLocalFiles, []);

    // 4. Alice downloads exact uploaded bytes from GCS; Bob gets reference PDF (strict isolation)
    const aliceDl = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf?download=1`, {
      headers: { Authorization: 'Bearer tok-alice' },
    });
    assert.equal(aliceDl.status, 200);
    assert.equal(Buffer.from(await aliceDl.arrayBuffer()).equals(SAMPLE_PDF_2), true);

    const bobList = (await (
      await fetch(`${baseUrl}/api/sourcebooks/pdfs`, {
        headers: { Authorization: 'Bearer tok-bob' },
      })
    ).json()) as { uploaded: Record<string, unknown> };
    assert.deepEqual(bobList.uploaded, {});

    const bobDl = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-dmg/pdf?download=1`, {
      headers: { Authorization: 'Bearer tok-bob' },
    });
    assert.equal(bobDl.status, 200);
    assert.equal(Buffer.from(await bobDl.arrayBuffer()).equals(SAMPLE_PDF_2), false);

    // 5. Quota enforcement counts GCS-stored bytes accurately -> 413
    const overQuota = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-mm/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-alice',
        'Content-Type': 'application/pdf',
      },
      body: Buffer.concat([SAMPLE_PDF_1, Buffer.alloc(3000, 0x20)]),
    });
    assert.equal(overQuota.status, 413);

    // 6. Bob deleting cannot remove Alice's GCS object; Alice deleting removes it cleanly
    await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-phb/pdf`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer tok-bob' },
    });
    assert.ok(bucket.objects.has('users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf'));

    const aliceDel = await fetch(`${baseUrl}/api/sourcebooks/rb-5e14-phb/pdf`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer tok-alice' },
    });
    assert.equal(aliceDel.status, 200);
    assert.equal(bucket.objects.has('users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf'), false);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    fs.rmSync(stagingTmpDir, { recursive: true, force: true });
  }
});

test('GcsPdfStorageAdapter fails closed if object metadata ownerUid does not match caller UID', async () => {
  const bucket = new InMemoryGcsBucket();
  const adapter = new GcsPdfStorageAdapter({
    bucketName: bucket.name,
    validBookIds: VALID_BOOK_IDS,
    bucket,
  });

  // Simulate tampered metadata ownerUid inside Alice's prefix
  bucket.objects.set('users/uid_alice_gcs/sourcebooks/rb-5e14-phb.pdf', {
    data: SAMPLE_PDF_1,
    metadata: {
      size: String(SAMPLE_PDF_1.length),
      contentType: 'application/pdf',
      metadata: { ownerUid: bobUser.uid, fileName: 'spoof.pdf' },
    },
  });

  assert.equal(await adapter.getUserPdfMeta(aliceUser.uid, 'rb-5e14-phb'), null);
  assert.equal(await adapter.openUserPdfReadStream(aliceUser.uid, 'rb-5e14-phb'), null);
  assert.deepEqual(await adapter.listUserPdfs(aliceUser.uid), {});
  await assert.rejects(() => adapter.deleteUserPdf(aliceUser.uid, 'rb-5e14-phb'));
});

test('migrateLocalUserPdfsToStorage migrates valid local per-UID PDFs idempotently and skips invalid files without modifying sources', async () => {
  const legacyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-legacy-pdfs-'));
  const bucket = new InMemoryGcsBucket();
  const gcsAdapter = new GcsPdfStorageAdapter({
    bucketName: bucket.name,
    validBookIds: VALID_BOOK_IDS,
    bucket,
  });

  try {
    const aliceDir = path.join(legacyDir, aliceUser.uid);
    fs.mkdirSync(aliceDir, { recursive: true });
    fs.writeFileSync(path.join(aliceDir, 'rb-5e14-phb.pdf'), SAMPLE_PDF_1);
    fs.writeFileSync(path.join(aliceDir, 'rb-5e14-dmg.pdf'), Buffer.from('not-a-pdf', 'utf-8'));
    fs.writeFileSync(path.join(aliceDir, 'rb-unknown-book.pdf'), SAMPLE_PDF_1);
    fs.writeFileSync(
      path.join(aliceDir, 'manifest.json'),
      JSON.stringify({
        'rb-5e14-phb': {
          fileName: 'Migrated-PHB.pdf',
          sizeBytes: SAMPLE_PDF_1.length,
          uploadedAt: '2026-12-01T12:00:00.000Z',
          ownerUid: aliceUser.uid,
        },
      })
    );

    // 1. Dry-run makes zero writes to GCS
    const dryReport = await migrateLocalUserPdfsToStorage({
      sourceDir: legacyDir,
      targetAdapter: gcsAdapter,
      validBookIds: VALID_BOOK_IDS,
      dryRun: true,
    });
    assert.equal(dryReport.scanned, 3);
    assert.equal(dryReport.wouldMigrate, 1);
    assert.equal(dryReport.skippedInvalid, 2);
    assert.equal(bucket.objects.size, 0);

    // 2. Execute migrates only the valid PDF and keeps original local file untouched
    const execReport = await migrateLocalUserPdfsToStorage({
      sourceDir: legacyDir,
      targetAdapter: gcsAdapter,
      validBookIds: VALID_BOOK_IDS,
      dryRun: false,
    });
    assert.equal(execReport.migrated, 1);
    assert.equal(execReport.skippedInvalid, 2);
    assert.equal(execReport.errors, 0);
    assert.ok(fs.existsSync(path.join(aliceDir, 'rb-5e14-phb.pdf')));

    const migratedMeta = await gcsAdapter.getUserPdfMeta(aliceUser.uid, 'rb-5e14-phb');
    assert.equal(migratedMeta?.fileName, 'Migrated-PHB.pdf');
    assert.equal(migratedMeta?.sizeBytes, SAMPLE_PDF_1.length);

    // 3. Re-running is strictly idempotent
    const secondRun = await migrateLocalUserPdfsToStorage({
      sourceDir: legacyDir,
      targetAdapter: gcsAdapter,
      validBookIds: VALID_BOOK_IDS,
      dryRun: false,
    });
    assert.equal(secondRun.migrated, 0);
    assert.equal(secondRun.skippedExists, 1);
  } finally {
    fs.rmSync(legacyDir, { recursive: true, force: true });
  }
});
