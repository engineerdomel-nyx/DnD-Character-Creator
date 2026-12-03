import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createMythosForgeApp } from '../../server.ts';
import type { AuthenticatedUser } from './auth.ts';
import { attachWebSocketUpgradeGuard } from './securityMiddleware.ts';

const aliceUser: AuthenticatedUser = {
  uid: 'uid_alice_http',
  email: 'alice@example.com',
  emailVerified: true,
  name: 'Alice',
  isAdmin: false,
};

const bobUser: AuthenticatedUser = {
  uid: 'uid_bob_http',
  email: 'bob@example.com',
  emailVerified: true,
  name: 'Bob',
  isAdmin: false,
};

const unverifiedUser: AuthenticatedUser = {
  uid: 'uid_unverified_http',
  email: 'unverified@example.com',
  emailVerified: false,
  name: 'Unverified',
  isAdmin: false,
};

const TOKENS: Record<string, AuthenticatedUser> = {
  'token-alice': aliceUser,
  'token-bob': bobUser,
  'token-unverified': unverifiedUser,
};

const SAMPLE_PDF_BYTES = Buffer.from(
  '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<<>>\n%%EOF\n',
  'utf-8'
);

async function startTestServer(options?: { uploadRateLimitMax?: number; isProduction?: boolean }) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mythosforge-sec-test-'));
  const { app } = createMythosForgeApp({
    verifyToken: async (token) => TOKENS[token] ?? null,
    pdfsDir: tmpDir,
    uploadRateLimitMax: options?.uploadRateLimitMax ?? 50,
  });
  const server = http.createServer(app);
  attachWebSocketUpgradeGuard(server, { isProduction: options?.isProduction ?? true });

  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;

  return {
    baseUrl,
    port: address.port,
    close: async () => {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('HTTP /api/me and /api/permissions enforce Bearer authentication and ignore spoofed client roles/UIDs', async () => {
  const srv = await startTestServer();
  try {
    // Unauthenticated -> 401
    const unauth = await fetch(`${srv.baseUrl}/api/me`);
    assert.equal(unauth.status, 401);

    // Invalid token -> 401
    const badToken = await fetch(`${srv.baseUrl}/api/me`, {
      headers: { Authorization: 'Bearer forged-jwt-token' },
    });
    assert.equal(badToken.status, 401);

    // Valid token with spoofed headers/query -> server returns ONLY verified identity
    const spoofed = await fetch(
      `${srv.baseUrl}/api/me?role=GM&uid=${aliceUser.uid}&isAdmin=true`,
      {
        headers: {
          Authorization: 'Bearer token-bob',
          'X-Role': 'GM',
          'X-User-Id': aliceUser.uid,
          'X-Is-Admin': 'true',
        },
      }
    );
    assert.equal(spoofed.status, 200);
    assert.equal(spoofed.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(spoofed.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    const body = (await spoofed.json()) as {
      user: { uid: string; isAdmin: boolean };
    };
    assert.equal(body.user.uid, bobUser.uid);
    assert.equal(body.user.isAdmin, false);

    // /api/permissions requires auth and returns capabilities + matrix
    const permsUnauth = await fetch(`${srv.baseUrl}/api/permissions`);
    assert.equal(permsUnauth.status, 401);

    const permsUnverified = await fetch(`${srv.baseUrl}/api/permissions`, {
      headers: { Authorization: 'Bearer token-unverified' },
    });
    assert.equal(permsUnverified.status, 200);
    const permsBody = (await permsUnverified.json()) as {
      capabilities: { canUploadSourcebookPdfs: boolean; canTrustClientRoleClaims: boolean };
      matrix: unknown[];
    };
    assert.equal(permsBody.capabilities.canUploadSourcebookPdfs, false);
    assert.equal(permsBody.capabilities.canTrustClientRoleClaims, false);
    assert.ok(Array.isArray(permsBody.matrix) && permsBody.matrix.length >= 10);
  } finally {
    await srv.close();
  }
});

test('HTTP sourcebook PDF routes enforce authentication, email verification, strict per-UID isolation, and magic-byte validation', async () => {
  const srv = await startTestServer();
  try {
    const bookId = 'rb-5e14-phb';

    // Guest gets empty uploaded map, NOT other users' files
    const guestList = await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs`);
    assert.equal(guestList.status, 200);
    assert.deepEqual(await guestList.json(), { uploaded: {} });

    // Invalid Bearer header on optionalAuth route returns 401 (never silently downgraded)
    const badList = await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs`, {
      headers: { Authorization: 'Bearer expired-invalid-token' },
    });
    assert.equal(badList.status, 401);

    // Unauthenticated upload -> 401
    const unauthUpload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/pdf' },
      body: SAMPLE_PDF_BYTES,
    });
    assert.equal(unauthUpload.status, 401);

    // Unverified email user upload & delete -> 403
    const unverifiedUpload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token-unverified',
        'Content-Type': 'application/pdf',
      },
      body: SAMPLE_PDF_BYTES,
    });
    assert.equal(unverifiedUpload.status, 403);

    const unverifiedDelete = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer token-unverified' },
    });
    assert.equal(unverifiedDelete.status, 403);

    // Non-PDF payload rejected -> 400
    const fakePdfUpload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token-alice',
        'Content-Type': 'application/pdf',
      },
      body: Buffer.from('<script>alert(1)</script>', 'utf-8'),
    });
    assert.equal(fakePdfUpload.status, 400);

    // Unknown / traversal bookId rejected -> 404
    const badBookUpload = await fetch(`${srv.baseUrl}/api/sourcebooks/not-a-book/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token-alice',
        'Content-Type': 'application/pdf',
      },
      body: SAMPLE_PDF_BYTES,
    });
    assert.equal(badBookUpload.status, 404);

    // Alice uploads her PDF -> 201
    const aliceUpload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token-alice',
        'Content-Type': 'application/pdf',
        'X-File-Name': encodeURIComponent('Alice-Retail-PHB.pdf'),
      },
      body: SAMPLE_PDF_BYTES,
    });
    assert.equal(aliceUpload.status, 201);

    // Alice sees her uploaded PDF; Bob does NOT see Alice's PDF even with spoofed query/headers
    const aliceList = (await (
      await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs`, {
        headers: { Authorization: 'Bearer token-alice' },
      })
    ).json()) as { uploaded: Record<string, { ownerUid: string; fileName: string }> };
    assert.equal(aliceList.uploaded[bookId]?.ownerUid, aliceUser.uid);

    const bobList = (await (
      await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs?uid=${aliceUser.uid}`, {
        headers: {
          Authorization: 'Bearer token-bob',
          'X-User-Id': aliceUser.uid,
          'X-Owner-Uid': aliceUser.uid,
        },
      })
    ).json()) as { uploaded: Record<string, unknown> };
    assert.deepEqual(bobList.uploaded, {});

    // Alice downloads her exact uploaded bytes; Bob gets the public generated reference PDF (NOT Alice's file)
    const aliceDownload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf?download=1`, {
      headers: { Authorization: 'Bearer token-alice' },
    });
    assert.equal(aliceDownload.status, 200);
    const aliceBytes = Buffer.from(await aliceDownload.arrayBuffer());
    assert.equal(aliceBytes.equals(SAMPLE_PDF_BYTES), true);

    const bobDownload = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf?download=1`, {
      headers: {
        Authorization: 'Bearer token-bob',
        'X-Owner-Uid': aliceUser.uid,
      },
    });
    assert.equal(bobDownload.status, 200);
    const bobBytes = Buffer.from(await bobDownload.arrayBuffer());
    assert.equal(bobBytes.equals(SAMPLE_PDF_BYTES), false);

    // Bob deleting bookId does NOT delete Alice's uploaded file
    const bobDelete = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer token-bob',
        'X-Owner-Uid': aliceUser.uid,
      },
    });
    assert.equal(bobDelete.status, 200);

    const aliceStillHasIt = (await (
      await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs`, {
        headers: { Authorization: 'Bearer token-alice' },
      })
    ).json()) as { uploaded: Record<string, unknown> };
    assert.ok(aliceStillHasIt.uploaded[bookId], "Bob's delete must never affect Alice's PDF");

    // Alice deletes her own PDF -> removed cleanly
    const aliceDelete = await fetch(`${srv.baseUrl}/api/sourcebooks/${bookId}/pdf`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer token-alice' },
    });
    assert.equal(aliceDelete.status, 200);
    const aliceAfterDelete = (await (
      await fetch(`${srv.baseUrl}/api/sourcebooks/pdfs`, {
        headers: { Authorization: 'Bearer token-alice' },
      })
    ).json()) as { uploaded: Record<string, unknown> };
    assert.deepEqual(aliceAfterDelete.uploaded, {});
  } finally {
    await srv.close();
  }
});

test('decommissioned legacy room-event and storage routes return 410 Gone even with spoofed GM payloads', async () => {
  const srv = await startTestServer();
  try {
    for (const route of [
      '/api/rooms/room-citadel/events',
      '/api/characters',
      '/api/campaigns',
      '/api/maps',
      '/api/presence',
      '/api/homebrew',
      '/api/ws-ticket',
    ]) {
      const res = await fetch(`${srv.baseUrl}${route}`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token-bob',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role: 'GM', type: 'fog:clear-all' }),
      });
      assert.equal(res.status, 410, `Legacy route ${route} must return 410 Gone`);
    }
  } finally {
    await srv.close();
  }
});

test('CORS policy blocks disallowed cross-origin API requests and upload rate limiter enforces 429', async () => {
  const srv = await startTestServer({ uploadRateLimitMax: 2 });
  try {
    // Disallowed cross-origin -> 403
    const evilCors = await fetch(`${srv.baseUrl}/api/me`, {
      headers: {
        Origin: 'https://evil-attacker.example',
        Authorization: 'Bearer token-alice',
      },
    });
    assert.equal(evilCors.status, 403);

    // Allowed native Capacitor origin -> 200 with explicit ACAO echo (never wildcard)
    const capCors = await fetch(`${srv.baseUrl}/api/me`, {
      headers: {
        Origin: 'capacitor://localhost',
        Authorization: 'Bearer token-alice',
      },
    });
    assert.equal(capCors.status, 200);
    assert.equal(capCors.headers.get('access-control-allow-origin'), 'capacitor://localhost');

    // Rate limit kicks in on 3rd PDF mutation request
    for (let i = 0; i < 2; i++) {
      const okRes = await fetch(`${srv.baseUrl}/api/sourcebooks/rb-5e14-phb/pdf`, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer token-alice' },
      });
      assert.equal(okRes.status, 200);
    }
    const throttled = await fetch(`${srv.baseUrl}/api/sourcebooks/rb-5e14-phb/pdf`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer token-alice' },
    });
    assert.equal(throttled.status, 429);
    assert.ok(throttled.headers.get('retry-after'));
  } finally {
    await srv.close();
  }
});

test('raw WebSocket upgrade attempts to /ws?room=citadel&role=GM are actively rejected with 401', async () => {
  const srv = await startTestServer({ isProduction: false });
  try {
    const rawResponse = await new Promise<string>((resolve, reject) => {
      const socket = net.createConnection({ host: '127.0.0.1', port: srv.port }, () => {
        socket.write(
          [
            'GET /ws?room=room-citadel&role=GM HTTP/1.1',
            `Host: 127.0.0.1:${srv.port}`,
            'Upgrade: websocket',
            'Connection: Upgrade',
            'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==',
            'Sec-WebSocket-Version: 13',
            '',
            '',
          ].join('\r\n')
        );
      });
      let data = '';
      socket.on('data', (chunk) => {
        data += chunk.toString('utf-8');
      });
      socket.on('end', () => resolve(data));
      socket.on('close', () => resolve(data));
      socket.on('error', reject);
    });

    assert.match(rawResponse, /^HTTP\/1\.1 401 Unauthorized/);
  } finally {
    await srv.close();
  }
});
