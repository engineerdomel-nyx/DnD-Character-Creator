import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { GameSystem } from '../types/ttrpg';
import type { CustomCharacterSheetTemplate } from '../utils/customSheetBlocks';

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeFirestoreId(raw: string, fallbackPrefix: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  if (SAFE_ID_RE.test(cleaned)) return cleaned;
  return `${fallbackPrefix}-${Date.now()}`;
}

function clampString(value: string | undefined, max: number, fallback = ''): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, max);
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  photoURL?: string;
  preferredSystem: GameSystem;
}

const VALID_SYSTEMS = new Set<GameSystem>(['5e-2014', '5e-2024', 'pf1e', 'pf2e']);

function normalizeSystem(val: unknown, fallback: GameSystem = '5e-2024'): GameSystem {
  return typeof val === 'string' && VALID_SYSTEMS.has(val as GameSystem)
    ? (val as GameSystem)
    : fallback;
}

/**
 * Reads the signed-in user's public-safe profile doc (`users/{uid}`).
 */
export async function loadUserProfileDoc(
  uid: string
): Promise<UserProfileData | null> {
  if (!SAFE_ID_RE.test(uid)) return null;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid,
      displayName: clampString(
        typeof data.displayName === 'string' ? data.displayName : '',
        80,
        'Adventurer'
      ),
      photoURL:
        typeof data.photoURL === 'string' && data.photoURL.trim()
          ? clampString(data.photoURL, 512)
          : undefined,
      preferredSystem: normalizeSystem(data.preferredSystem),
    };
  } catch {
    return null;
  }
}

/**
 * Creates or updates the user's public-safe profile (`users/{uid}`) and
 * isolated PII account doc (`users/{uid}/private/account`).
 * Firestore rules require a verified email before writes; unverified accounts
 * safely skip cloud profile writes until verification completes.
 */
export async function syncUserProfileDocs(
  user: User,
  preferredSystem: GameSystem = '5e-2024'
): Promise<UserProfileData | null> {
  const uid = user.uid;
  if (!SAFE_ID_RE.test(uid)) return null;

  const fallbackDisplayName = clampString(
    user.displayName || user.email?.split('@')[0],
    80,
    'Adventurer'
  );
  const photoURL = clampString(user.photoURL ?? '', 512);

  if (!user.emailVerified) {
    return {
      uid,
      displayName: fallbackDisplayName,
      photoURL: photoURL || undefined,
      preferredSystem: normalizeSystem(preferredSystem),
    };
  }

  const profilePath = `users/${uid}`;
  const profileRef = doc(db, 'users', uid);
  let resolvedProfile: UserProfileData = {
    uid,
    displayName: fallbackDisplayName,
    photoURL: photoURL || undefined,
    preferredSystem: normalizeSystem(preferredSystem),
  };

  try {
    const existingSnap = await getDoc(profileRef);
    if (!existingSnap.exists()) {
      const payload: Record<string, unknown> = {
        uid,
        displayName: fallbackDisplayName,
        preferredSystem: normalizeSystem(preferredSystem),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photoURL) payload.photoURL = photoURL;
      await setDoc(profileRef, payload);
    } else {
      const existingData = existingSnap.data();
      const keptSystem = normalizeSystem(existingData?.preferredSystem, preferredSystem);
      const keptDisplayName = clampString(
        user.displayName ||
          (typeof existingData?.displayName === 'string'
            ? existingData.displayName
            : fallbackDisplayName),
        80,
        fallbackDisplayName
      );
      const keptPhoto =
        photoURL ||
        (typeof existingData?.photoURL === 'string'
          ? clampString(existingData.photoURL, 512)
          : '');
      const updates: Record<string, unknown> = {
        displayName: keptDisplayName,
        preferredSystem: keptSystem,
        updatedAt: serverTimestamp(),
      };
      if (keptPhoto) updates.photoURL = keptPhoto;
      await updateDoc(profileRef, updates);
      resolvedProfile = {
        uid,
        displayName: keptDisplayName,
        photoURL: keptPhoto || undefined,
        preferredSystem: keptSystem,
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, profilePath);
  }

  if (user.email) {
    const privatePath = `users/${uid}/private/account`;
    const privateRef = doc(db, 'users', uid, 'private', 'account');
    try {
      const privSnap = await getDoc(privateRef);
      const safeEmail = clampString(user.email, 254);
      if (!privSnap.exists()) {
        await setDoc(privateRef, {
          uid,
          email: safeEmail,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else if (privSnap.data()?.email !== safeEmail) {
        await updateDoc(privateRef, {
          email: safeEmail,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, privatePath);
    }
  }

  return resolvedProfile;
}

/**
 * Updates user profile fields (`displayName`, `photoURL`, `preferredSystem`)
 * in `users/{uid}` in compliance with firestore.rules.
 */
export async function updateUserProfileDoc(
  user: User,
  patch: {
    displayName: string;
    photoURL?: string;
    preferredSystem: GameSystem;
  }
): Promise<{ syncedToCloud: boolean; profile: UserProfileData }> {
  const uid = user.uid;
  const displayName = clampString(patch.displayName, 80, 'Adventurer');
  const photoURL = clampString(patch.photoURL ?? '', 512);
  const preferredSystem = normalizeSystem(patch.preferredSystem);
  const profile: UserProfileData = {
    uid,
    displayName,
    photoURL: photoURL || undefined,
    preferredSystem,
  };

  if (!SAFE_ID_RE.test(uid) || !user.emailVerified) {
    return { syncedToCloud: false, profile };
  }

  const profilePath = `users/${uid}`;
  const profileRef = doc(db, 'users', uid);
  try {
    const existingSnap = await getDoc(profileRef);
    if (!existingSnap.exists()) {
      const payload: Record<string, unknown> = {
        uid,
        displayName,
        preferredSystem,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photoURL) payload.photoURL = photoURL;
      await setDoc(profileRef, payload);
    } else {
      const updates: Record<string, unknown> = {
        displayName,
        preferredSystem,
        photoURL,
        updatedAt: serverTimestamp(),
      };
      await updateDoc(profileRef, updates);
    }
    return { syncedToCloud: true, profile };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }
}

export async function loadUserCustomSheets(
  uid: string
): Promise<CustomCharacterSheetTemplate[]> {
  const path = `users/${uid}/customSheets`;
  try {
    const q = query(
      collection(db, 'users', uid, 'customSheets'),
      where('ownerUid', '==', uid)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.id || d.id),
        name: String(data.title || data.name || 'Custom Character Sheet'),
        system: (data.system as GameSystem) || '5e-2024',
        author: String(data.author || 'Adventurer'),
        characterClass:
          typeof data.className === 'string' ? data.className : undefined,
        blocks: Array.isArray(data.blocks) ? data.blocks : [],
        updatedAt:
          typeof data.updatedAt?.toDate === 'function'
            ? data.updatedAt.toDate().toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveUserCustomSheet(
  uid: string,
  sheet: CustomCharacterSheetTemplate
): Promise<void> {
  const sheetId = sanitizeFirestoreId(sheet.id, 'sheet');
  const path = `users/${uid}/customSheets/${sheetId}`;
  const ref = doc(db, 'users', uid, 'customSheets', sheetId);
  const blocks = Array.isArray(sheet.blocks) ? sheet.blocks.slice(0, 40) : [];

  try {
    const existing = await getDoc(ref);
    const baseFields: Record<string, unknown> = {
      title: clampString(sheet.name, 120, 'Custom Character Sheet'),
      system: sheet.system,
      preset: 'full',
      author: clampString(sheet.author, 80, 'Adventurer'),
      blocks,
      updatedAt: serverTimestamp(),
    };
    if (sheet.characterClass) {
      baseFields.className = clampString(sheet.characterClass, 80);
    }

    if (!existing.exists()) {
      await setDoc(ref, {
        id: sheetId,
        ownerUid: uid,
        ...baseFields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, baseFields);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteUserCustomSheet(
  uid: string,
  sheetId: string
): Promise<void> {
  const safeId = sanitizeFirestoreId(sheetId, 'sheet');
  const path = `users/${uid}/customSheets/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'customSheets', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function loadUserHomebrewBookmarks(uid: string): Promise<string[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const q = query(
      collection(db, 'users', uid, 'bookmarks'),
      where('ownerUid', '==', uid)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => String(d.data().homebrewId || d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function setUserHomebrewBookmark(
  uid: string,
  homebrewId: string,
  bookmarked: boolean
): Promise<void> {
  const safeId = sanitizeFirestoreId(homebrewId, 'hb');
  const path = `users/${uid}/bookmarks/${safeId}`;
  const ref = doc(db, 'users', uid, 'bookmarks', safeId);
  try {
    if (bookmarked) {
      const existing = await getDoc(ref);
      if (!existing.exists()) {
        await setDoc(ref, {
          ownerUid: uid,
          homebrewId: safeId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      await deleteDoc(ref);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      bookmarked ? OperationType.WRITE : OperationType.DELETE,
      path
    );
  }
}
