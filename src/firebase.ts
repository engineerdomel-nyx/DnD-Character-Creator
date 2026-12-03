import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  indexedDBLocalPersistence,
  inMemoryPersistence,
  OAuthProvider,
  getAuth,
  setPersistence,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import { resolveFirebasePublicConfig } from './utils/authConfig';
import type { SessionPersistenceMode } from './utils/authProviders';
import { isNativeCapacitorApp } from './utils/platformRuntime';

export const firebasePublicConfig = resolveFirebasePublicConfig();
const app = initializeApp(firebasePublicConfig);

let firestoreInstance: Firestore;
let offlinePersistenceEnabled = false;

if (typeof window !== 'undefined') {
  try {
    firestoreInstance = initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebasePublicConfig.firestoreDatabaseId
    );
    offlinePersistenceEnabled = true;
  } catch {
    // Fallback for restricted private-browsing / SSR environments where IndexedDB is unavailable
    firestoreInstance = getFirestore(
      app,
      firebasePublicConfig.firestoreDatabaseId
    );
  }
} else {
  firestoreInstance = getFirestore(
    app,
    firebasePublicConfig.firestoreDatabaseId
  );
}

export const db = firestoreInstance;
export const isOfflinePersistenceEnabled = offlinePersistenceEnabled;
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const appleProvider = new OAuthProvider('apple.com');
appleProvider.addScope('email');
appleProvider.addScope('name');

/**
 * Configures Firebase Auth session persistence with safe fallbacks for
 * restricted private-browsing contexts.
 */
export async function configureAuthPersistence(
  mode: SessionPersistenceMode = 'local'
): Promise<void> {
  if (typeof window === 'undefined') return;
  const preferredOrder =
    mode === 'session'
      ? [browserSessionPersistence, inMemoryPersistence]
      : isNativeCapacitorApp()
        ? [
            indexedDBLocalPersistence,
            browserLocalPersistence,
            browserSessionPersistence,
            inMemoryPersistence,
          ]
        : [
            browserLocalPersistence,
            indexedDBLocalPersistence,
            browserSessionPersistence,
            inMemoryPersistence,
          ];
  for (const persistence of preferredOrder) {
    try {
      await setPersistence(auth, persistence);
      return;
    } catch {
      // Try next storage-safe persistence fallback
    }
  }
}

if (typeof window !== 'undefined') {
  void configureAuthPersistence('local');
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
