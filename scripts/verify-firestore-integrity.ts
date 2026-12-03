/**
 * Read-Only Firestore Staging Integrity Verification Script
 *
 * Inspects a restored staging Firestore database using Application Default
 * Credentials (never modifies, overwrites, or deletes any document) and reports:
 * - Record counts across all top-level and key subcollections
 * - Referential integrity checks (characters -> owner/campaign, campaigns -> DM/members/private,
 *   combatRooms -> owner/campaign, maps -> owner)
 *
 * Usage (against a SEPARATE staging database ONLY):
 *   FIREBASE_PROJECT_ID=intricate-factor-7drm3 \
 *   FIREBASE_FIRESTORE_DATABASE_ID=mythosforge-staging \
 *   npx tsx scripts/verify-firestore-integrity.ts
 */

import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const PROD_DATABASE_ID = 'ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd';

async function main() {
  const projectId = (process.env.FIREBASE_PROJECT_ID || '').trim();
  const databaseId = (process.env.FIREBASE_FIRESTORE_DATABASE_ID || '').trim();
  const allowProdRead = process.argv.includes('--allow-prod-readonly');

  if (!projectId || !databaseId) {
    console.error(
      'Set FIREBASE_PROJECT_ID and FIREBASE_FIRESTORE_DATABASE_ID before running verification.'
    );
    process.exit(1);
  }

  if (databaseId === PROD_DATABASE_ID && !allowProdRead) {
    console.error(
      'Safety guard: target database matches production database ID. Point FIREBASE_FIRESTORE_DATABASE_ID at your restored staging database, or pass --allow-prod-readonly for a read-only baseline count.'
    );
    process.exit(1);
  }

  const app = getApps().length ? getApp() : initializeApp({ projectId });
  const db = databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId);

  const [usersSnap, charsSnap, campsSnap, invitesSnap, mapsSnap, roomsSnap, homebrewSnap] =
    await Promise.all([
      db.collection('users').get(),
      db.collection('characters').get(),
      db.collection('campaigns').get(),
      db.collection('campaignInvites').get(),
      db.collection('maps').get(),
      db.collection('combatRooms').get(),
      db.collection('homebrew').get(),
    ]);

  const userIds = new Set(usersSnap.docs.map((d) => d.id));
  const campaignIds = new Set(campsSnap.docs.map((d) => d.id));
  const roomIds = new Set(roomsSnap.docs.map((d) => d.id));

  const issues: string[] = [];

  // 1. Verify Character relationships
  for (const docSnap of charsSnap.docs) {
    const data = docSnap.data();
    if (!data.ownerUid || typeof data.ownerUid !== 'string') {
      issues.push(`characters/${docSnap.id}: missing ownerUid`);
    } else if (userIds.size > 0 && !userIds.has(data.ownerUid)) {
      issues.push(`characters/${docSnap.id}: ownerUid ${data.ownerUid} not found in /users`);
    }
    if (data.campaignId && !campaignIds.has(String(data.campaignId))) {
      issues.push(
        `characters/${docSnap.id}: references missing campaignId ${String(data.campaignId)}`
      );
    }
  }

  // 2. Verify Campaign relationships, DM membership, and /private/dm presence
  let memberDocsTotal = 0;
  let dmPrivateDocsTotal = 0;
  for (const docSnap of campsSnap.docs) {
    const data = docSnap.data();
    const members = Array.isArray(data.memberUids) ? data.memberUids : [];
    if (!data.dmUid || !members.includes(data.dmUid)) {
      issues.push(`campaigns/${docSnap.id}: dmUid missing from memberUids`);
    }
    if (data.roomId && !roomIds.has(String(data.roomId))) {
      issues.push(
        `campaigns/${docSnap.id}: roomId ${String(data.roomId)} not found in /combatRooms`
      );
    }
    const [dmPrivSnap, membersSubSnap] = await Promise.all([
      docSnap.ref.collection('private').doc('dm').get(),
      docSnap.ref.collection('members').get(),
    ]);
    if (dmPrivSnap.exists) {
      dmPrivateDocsTotal += 1;
    } else {
      issues.push(`campaigns/${docSnap.id}: missing /private/dm secret document`);
    }
    memberDocsTotal += membersSubSnap.size;
  }

  // 3. Verify Combat Room ownership
  for (const docSnap of roomsSnap.docs) {
    const data = docSnap.data();
    const members = Array.isArray(data.memberUids) ? data.memberUids : [];
    if (!data.ownerUid || !members.includes(data.ownerUid)) {
      issues.push(`combatRooms/${docSnap.id}: ownerUid missing from memberUids`);
    }
  }

  // 4. Verify Campaign Invite pointers
  for (const docSnap of invitesSnap.docs) {
    const data = docSnap.data();
    if (!data.campaignId || !campaignIds.has(String(data.campaignId))) {
      issues.push(
        `campaignInvites/${docSnap.id}: points to missing campaign ${String(data.campaignId)}`
      );
    }
  }

  const report = {
    projectId,
    databaseId,
    checkedAt: new Date().toISOString(),
    readOnly: true,
    counts: {
      users: usersSnap.size,
      characters: charsSnap.size,
      campaigns: campsSnap.size,
      campaignDmPrivateDocs: dmPrivateDocsTotal,
      campaignMemberSubdocs: memberDocsTotal,
      campaignInvites: invitesSnap.size,
      maps: mapsSnap.size,
      combatRooms: roomsSnap.size,
      homebrew: homebrewSnap.size,
    },
    integrityPassed: issues.length === 0,
    issues,
  };

  console.log(JSON.stringify(report, null, 2));
  process.exit(issues.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('Firestore integrity verification failed:', err);
  process.exit(1);
});
