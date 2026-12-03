import bundledConfig from '../../firebase-applet-config.json';

export interface FirebasePublicConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId: string;
  storageBucket: string;
  messagingSenderId: string;
  measurementId?: string;
}

type PublicEnvMap = Record<string, string | undefined>;

function pickEnv(
  env: PublicEnvMap | undefined,
  key: string,
  fallback: string
): string {
  const val = env?.[key];
  if (typeof val === 'string' && val.trim().length > 0) {
    return val.trim();
  }
  return fallback;
}

/**
 * Resolves public Firebase Web SDK configuration from optional VITE_FIREBASE_*
 * environment variables with a safe fallback to firebase-applet-config.json.
 * Never reads or exposes privileged Firebase Admin credentials.
 */
export function resolveFirebasePublicConfig(
  envOverride?: PublicEnvMap
): FirebasePublicConfig {
  const metaEnv: PublicEnvMap | undefined =
    envOverride ??
    (typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: PublicEnvMap }).env
      : undefined);

  return {
    projectId: pickEnv(metaEnv, 'VITE_FIREBASE_PROJECT_ID', bundledConfig.projectId),
    appId: pickEnv(metaEnv, 'VITE_FIREBASE_APP_ID', bundledConfig.appId),
    apiKey: pickEnv(metaEnv, 'VITE_FIREBASE_API_KEY', bundledConfig.apiKey),
    authDomain: pickEnv(metaEnv, 'VITE_FIREBASE_AUTH_DOMAIN', bundledConfig.authDomain),
    firestoreDatabaseId: pickEnv(
      metaEnv,
      'VITE_FIREBASE_FIRESTORE_DATABASE_ID',
      bundledConfig.firestoreDatabaseId
    ),
    storageBucket: pickEnv(
      metaEnv,
      'VITE_FIREBASE_STORAGE_BUCKET',
      bundledConfig.storageBucket
    ),
    messagingSenderId: pickEnv(
      metaEnv,
      'VITE_FIREBASE_MESSAGING_SENDER_ID',
      bundledConfig.messagingSenderId
    ),
    measurementId: pickEnv(
      metaEnv,
      'VITE_FIREBASE_MEASUREMENT_ID',
      bundledConfig.measurementId || ''
    ),
  };
}
