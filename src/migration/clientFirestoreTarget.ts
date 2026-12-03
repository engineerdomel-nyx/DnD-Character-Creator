import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import type { MigrationTargetStore } from './types.ts';

/**
 * Client-SDK Firestore target adapter for migrating an authenticated user's own
 * records through database-enforced `firestore.rules` (works on both AI Studio
 * Starter Tier and user-owned Blaze projects with zero Admin SDK IAM setup).
 */
export class ClientFirestoreMigrationTarget implements MigrationTargetStore {
  private readonly firestore: Firestore;

  constructor(firestore: Firestore) {
    this.firestore = firestore;
  }

  async getDocument(docPath: string): Promise<Record<string, unknown> | null> {
    const segments = docPath.split('/').filter(Boolean);
    if (segments.length < 2 || segments.length % 2 !== 0) {
      throw new Error(`Invalid Firestore document path: ${docPath}`);
    }
    const ref = doc(this.firestore, segments[0], ...segments.slice(1));
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return snap.data() as Record<string, unknown>;
  }

  async setDocument(
    docPath: string,
    data: Record<string, unknown>,
    options: { isCreate: boolean }
  ): Promise<void> {
    const segments = docPath.split('/').filter(Boolean);
    if (segments.length < 2 || segments.length % 2 !== 0) {
      throw new Error(`Invalid Firestore document path: ${docPath}`);
    }
    const ref = doc(this.firestore, segments[0], ...segments.slice(1));
    if (options.isCreate) {
      await setDoc(ref, {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const {
        createdAt: _c,
        id: _id,
        roomId: _roomId,
        ownerUid: _ownerUid,
        dmUid: _dmUid,
        authorUid: _authorUid,
        ...updatable
      } = data;
      await updateDoc(ref, {
        ...updatable,
        updatedAt: serverTimestamp(),
      });
    }
  }

  async deleteDocument(docPath: string): Promise<void> {
    const segments = docPath.split('/').filter(Boolean);
    if (segments.length < 2 || segments.length % 2 !== 0) {
      throw new Error(`Invalid Firestore document path: ${docPath}`);
    }
    const ref = doc(this.firestore, segments[0], ...segments.slice(1));
    await deleteDoc(ref);
  }
}
