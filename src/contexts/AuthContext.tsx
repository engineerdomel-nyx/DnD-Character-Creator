import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  EmailAuthProvider,
  OAuthProvider,
  createUserWithEmailAndPassword,
  getRedirectResult,
  linkWithCredential,
  linkWithPopup,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  unlink,
  updateProfile,
  type AuthCredential,
  type User,
} from 'firebase/auth';
import {
  appleProvider,
  auth,
  configureAuthPersistence,
  googleProvider,
} from '../firebase';
import {
  loadUserProfileDoc,
  syncUserProfileDocs,
  updateUserProfileDoc,
  type UserProfileData,
} from '../services/firestoreSync';
import { purgeSensitiveCachesOnLogout } from '../services/pwaLifecycle';
import { isNativeCapacitorApp } from '../utils/platformRuntime';
import type { GameSystem } from '../types/ttrpg';
import {
  canUnlinkProvider,
  extractLinkedProviders,
  mapFirebaseAuthError,
  normalizeEmail,
  sanitizeDisplayName,
  validateAvatarUrl,
  validateEmailInput,
  validatePasswordForLogin,
  validatePasswordForRegistration,
  type AuthModalMode,
  type SessionPersistenceMode,
  type SupportedProviderId,
} from '../utils/authProviders';

export interface PendingLinkConflict {
  email: string;
  incomingProviderId: SupportedProviderId;
  credential: AuthCredential;
}

export interface AccountIdentity {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
  preferredSystem: GameSystem;
  providers: SupportedProviderId[];
  isVerifiedForCloudWrite: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  identity: AccountIdentity | null;
  authReady: boolean;
  signingIn: boolean;
  authError: string;
  authNotice: string;
  isSignedIn: boolean;
  emailVerified: boolean;
  linkedProviders: SupportedProviderId[];
  pendingLinkConflict: PendingLinkConflict | null;
  authModalOpen: boolean;
  authModalMode: AuthModalMode;
  openAuthModal: (mode?: AuthModalMode) => void;
  closeAuthModal: () => void;
  signInWithGoogle: (persistence?: SessionPersistenceMode) => Promise<User | null>;
  signInWithApple: (persistence?: SessionPersistenceMode) => Promise<User | null>;
  signInWithEmail: (
    email: string,
    password: string,
    persistence?: SessionPersistenceMode
  ) => Promise<User | null>;
  registerWithEmail: (
    email: string,
    password: string,
    confirmPassword: string,
    displayName: string,
    persistence?: SessionPersistenceMode
  ) => Promise<User | null>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  sendVerificationEmail: () => Promise<boolean>;
  refreshUserSession: () => Promise<boolean>;
  updateAccountProfile: (patch: {
    displayName: string;
    photoURL?: string;
    preferredSystem: GameSystem;
  }) => Promise<boolean>;
  linkGoogleProvider: () => Promise<boolean>;
  linkAppleProvider: () => Promise<boolean>;
  linkEmailPassword: (
    email: string,
    password: string,
    confirmPassword: string
  ) => Promise<boolean>;
  unlinkAuthProvider: (providerId: SupportedProviderId) => Promise<boolean>;
  clearPendingLinkConflict: () => void;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
  clearAuthNotice: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [pendingLinkConflict, setPendingLinkConflict] =
    useState<PendingLinkConflict | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signin');
  const [profileRevision, setProfileRevision] = useState(0);

  const hydrateUserProfile = useCallback(async (nextUser: User) => {
    try {
      const synced = await syncUserProfileDocs(nextUser);
      if (synced) {
        setProfile(synced);
        return;
      }
      const loaded = await loadUserProfileDoc(nextUser.uid);
      if (loaded) {
        setProfile(loaded);
      }
    } catch (err) {
      console.error('Failed to sync user profile in Firestore:', err);
      setProfile((prev) =>
        prev?.uid === nextUser.uid
          ? prev
          : {
              uid: nextUser.uid,
              displayName: sanitizeDisplayName(
                nextUser.displayName || nextUser.email?.split('@')[0] || '',
                'Adventurer'
              ),
              photoURL: nextUser.photoURL || undefined,
              preferredSystem: '5e-2024',
            }
      );
    }
  }, []);

  useEffect(() => {
    void getRedirectResult(auth)
      .then((res) => {
        if (res?.user) {
          setAuthModalOpen(false);
          setAuthError('');
        }
      })
      .catch((err) => {
        const code = (err as { code?: string })?.code || '';
        if (code && code !== 'auth/no-auth-event') {
          setAuthError(mapFirebaseAuthError(err));
        }
      });

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        setAuthError('');
        void hydrateUserProfile(nextUser);
      } else {
        setProfile(null);
      }
    });
    return () => unsubscribe();
  }, [hydrateUserProfile]);

  const attachPendingCredentialIfMatching = useCallback(
    async (signedInUser: User) => {
      if (!pendingLinkConflict) return;
      const conflictEmail = normalizeEmail(pendingLinkConflict.email);
      const userEmail = normalizeEmail(signedInUser.email || '');
      if (conflictEmail && userEmail && conflictEmail !== userEmail) return;
      try {
        await linkWithCredential(signedInUser, pendingLinkConflict.credential);
        setPendingLinkConflict(null);
        setProfileRevision((r) => r + 1);
        setAuthNotice(
          'Your sign-in methods have been linked to your single MythosForge account.'
        );
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
      }
    },
    [pendingLinkConflict]
  );

  const openAuthModal = useCallback((mode: AuthModalMode = 'signin') => {
    setAuthError('');
    setAuthNotice('');
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const handleOAuthPopupSignIn = useCallback(
    async (
      provider: typeof googleProvider | typeof appleProvider,
      providerId: 'google.com' | 'apple.com',
      persistence: SessionPersistenceMode = 'local'
    ): Promise<User | null> => {
      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        await configureAuthPersistence(persistence);
        const result = await signInWithPopup(auth, provider);
        await attachPendingCredentialIfMatching(result.user);
        setAuthModalOpen(false);
        return result.user;
      } catch (err) {
        const code = (err as { code?: string })?.code || '';
        // In native Capacitor WebViews where popups are blocked/unsupported, gracefully fall back to redirect flow
        if (
          isNativeCapacitorApp() &&
          (code === 'auth/popup-blocked' ||
            code === 'auth/operation-not-supported-in-this-environment')
        ) {
          try {
            await signInWithRedirect(auth, provider);
            return null;
          } catch (redirectErr) {
            setAuthError(mapFirebaseAuthError(redirectErr));
            return null;
          }
        }
        if (code === 'auth/account-exists-with-different-credential') {
          const email = String(
            (err as { customData?: { email?: string } })?.customData?.email || ''
          );
          const credential = OAuthProvider.credentialFromError(err as never);
          if (credential && email) {
            setPendingLinkConflict({
              email,
              incomingProviderId: providerId,
              credential,
            });
          }
        }
        setAuthError(mapFirebaseAuthError(err));
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    [attachPendingCredentialIfMatching]
  );

  const signInWithGoogle = useCallback(
    (persistence: SessionPersistenceMode = 'local') =>
      handleOAuthPopupSignIn(googleProvider, 'google.com', persistence),
    [handleOAuthPopupSignIn]
  );

  const signInWithApple = useCallback(
    (persistence: SessionPersistenceMode = 'local') =>
      handleOAuthPopupSignIn(appleProvider, 'apple.com', persistence),
    [handleOAuthPopupSignIn]
  );

  const signInWithEmail = useCallback(
    async (
      rawEmail: string,
      password: string,
      persistence: SessionPersistenceMode = 'local'
    ): Promise<User | null> => {
      const emailCheck = validateEmailInput(rawEmail);
      if (!emailCheck.valid) {
        setAuthError(emailCheck.error || 'Invalid email address.');
        return null;
      }
      const passCheck = validatePasswordForLogin(password);
      if (!passCheck.valid) {
        setAuthError(passCheck.error || 'Please enter your password.');
        return null;
      }

      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        await configureAuthPersistence(persistence);
        const email = normalizeEmail(rawEmail);
        const result = await signInWithEmailAndPassword(auth, email, password);
        await attachPendingCredentialIfMatching(result.user);
        setAuthModalOpen(false);
        return result.user;
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    [attachPendingCredentialIfMatching]
  );

  const registerWithEmail = useCallback(
    async (
      rawEmail: string,
      password: string,
      confirmPassword: string,
      rawDisplayName: string,
      persistence: SessionPersistenceMode = 'local'
    ): Promise<User | null> => {
      const emailCheck = validateEmailInput(rawEmail);
      if (!emailCheck.valid) {
        setAuthError(emailCheck.error || 'Invalid email address.');
        return null;
      }
      const passCheck = validatePasswordForRegistration(password, confirmPassword);
      if (!passCheck.valid) {
        setAuthError(passCheck.error || 'Password does not meet requirements.');
        return null;
      }

      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        await configureAuthPersistence(persistence);
        const email = normalizeEmail(rawEmail);
        const displayName = sanitizeDisplayName(
          rawDisplayName,
          email.split('@')[0] || 'Adventurer'
        );
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, { displayName });
        await sendEmailVerification(result.user).catch(() => {});
        setProfile({
          uid: result.user.uid,
          displayName,
          photoURL: result.user.photoURL || undefined,
          preferredSystem: '5e-2024',
        });
        setProfileRevision((r) => r + 1);
        setAuthNotice(
          `Account created! We sent a verification link to ${email}. Verify your email to enable Cloud Firestore syncing and DM hosting.`
        );
        setAuthModalOpen(false);
        return result.user;
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    []
  );

  const sendPasswordReset = useCallback(async (rawEmail: string): Promise<boolean> => {
    const emailCheck = validateEmailInput(rawEmail);
    if (!emailCheck.valid) {
      setAuthError(emailCheck.error || 'Invalid email address.');
      return false;
    }
    setSigningIn(true);
    setAuthError('');
    setAuthNotice('');
    try {
      const email = normalizeEmail(rawEmail);
      await sendPasswordResetEmail(auth, email);
      setAuthNotice(
        `If an account exists for ${email}, a password reset link has been sent. Check your inbox and spam folder.`
      );
      return true;
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const sendVerificationEmail = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) {
      setAuthError('Sign in first to request a verification email.');
      return false;
    }
    setSigningIn(true);
    setAuthError('');
    setAuthNotice('');
    try {
      await sendEmailVerification(current);
      setAuthNotice(
        `Verification email sent to ${current.email}. Click the link in your inbox, then press "Refresh Verification".`
      );
      return true;
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const refreshUserSession = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    setSigningIn(true);
    setAuthError('');
    try {
      await reload(current);
      await current.getIdToken(true);
      setUser(auth.currentUser);
      setProfileRevision((r) => r + 1);
      if (auth.currentUser?.emailVerified) {
        await hydrateUserProfile(auth.currentUser);
        setAuthNotice('Email verified! Full Cloud Firestore sync is now active.');
        return true;
      }
      setAuthNotice(
        'Email is still pending verification. Click the verification link in your inbox and try refreshing again.'
      );
      return false;
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, [hydrateUserProfile]);

  const updateAccountProfile = useCallback(
    async (patch: {
      displayName: string;
      photoURL?: string;
      preferredSystem: GameSystem;
    }): Promise<boolean> => {
      const current = auth.currentUser;
      if (!current) {
        setAuthError('Sign in to update your profile.');
        return false;
      }
      const avatarCheck = validateAvatarUrl(patch.photoURL || '');
      if (!avatarCheck.valid) {
        setAuthError(avatarCheck.error || 'Invalid avatar URL.');
        return false;
      }
      const displayName = sanitizeDisplayName(
        patch.displayName,
        current.email?.split('@')[0] || 'Adventurer'
      );

      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        await updateProfile(current, {
          displayName,
          photoURL: avatarCheck.normalized || null,
        });
        const { syncedToCloud, profile: nextProfile } = await updateUserProfileDoc(
          current,
          {
            displayName,
            photoURL: avatarCheck.normalized || undefined,
            preferredSystem: patch.preferredSystem,
          }
        );
        setProfile(nextProfile);
        setProfileRevision((r) => r + 1);
        setAuthNotice(
          syncedToCloud
            ? 'Profile updated and synced to your MythosForge account.'
            : 'Profile updated on your account. Verify your email to sync profile preferences to Cloud Firestore.'
        );
        return true;
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
        return false;
      } finally {
        setSigningIn(false);
      }
    },
    []
  );

  const linkGoogleProvider = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    setSigningIn(true);
    setAuthError('');
    setAuthNotice('');
    try {
      await linkWithPopup(current, googleProvider);
      await reload(current);
      setProfileRevision((r) => r + 1);
      setAuthNotice('Google Sign-In linked to your MythosForge account.');
      return true;
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const linkAppleProvider = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    setSigningIn(true);
    setAuthError('');
    setAuthNotice('');
    try {
      await linkWithPopup(current, appleProvider);
      await reload(current);
      setProfileRevision((r) => r + 1);
      setAuthNotice('Apple Sign-In linked to your MythosForge account.');
      return true;
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const linkEmailPassword = useCallback(
    async (
      rawEmail: string,
      password: string,
      confirmPassword: string
    ): Promise<boolean> => {
      const current = auth.currentUser;
      if (!current) return false;
      const emailCheck = validateEmailInput(rawEmail || current.email || '');
      if (!emailCheck.valid) {
        setAuthError(emailCheck.error || 'Invalid email address.');
        return false;
      }
      const passCheck = validatePasswordForRegistration(password, confirmPassword);
      if (!passCheck.valid) {
        setAuthError(passCheck.error || 'Invalid password.');
        return false;
      }

      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        const email = normalizeEmail(rawEmail || current.email || '');
        const cred = EmailAuthProvider.credential(email, password);
        await linkWithCredential(current, cred);
        await reload(current);
        setProfileRevision((r) => r + 1);
        setAuthNotice('Email & Password sign-in linked to your MythosForge account.');
        return true;
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
        return false;
      } finally {
        setSigningIn(false);
      }
    },
    []
  );

  const unlinkAuthProvider = useCallback(
    async (providerId: SupportedProviderId): Promise<boolean> => {
      const current = auth.currentUser;
      if (!current) return false;
      const currentProviders = extractLinkedProviders(current.providerData);
      const guard = canUnlinkProvider(currentProviders, providerId);
      if (!guard.allowed) {
        setAuthError(guard.reason || 'Cannot unlink this sign-in method.');
        return false;
      }

      setSigningIn(true);
      setAuthError('');
      setAuthNotice('');
      try {
        await unlink(current, providerId);
        await reload(current);
        setProfileRevision((r) => r + 1);
        setAuthNotice('Sign-in method disconnected from your account.');
        return true;
      } catch (err) {
        setAuthError(mapFirebaseAuthError(err));
        return false;
      } finally {
        setSigningIn(false);
      }
    },
    []
  );

  const signOutUser = useCallback(async () => {
    setAuthError('');
    setAuthNotice('');
    setPendingLinkConflict(null);
    await signOut(auth);
    void purgeSensitiveCachesOnLogout().catch(() => {});
  }, []);

  const clearAuthError = useCallback(() => setAuthError(''), []);
  const clearAuthNotice = useCallback(() => setAuthNotice(''), []);
  const clearPendingLinkConflict = useCallback(
    () => setPendingLinkConflict(null),
    []
  );

  const linkedProviders = useMemo(
    () => extractLinkedProviders(user?.providerData),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, profileRevision]
  );

  const emailVerified = Boolean(user?.emailVerified);

  const identity = useMemo<AccountIdentity | null>(() => {
    if (!user) return null;
    const displayName = sanitizeDisplayName(
      profile?.displayName || user.displayName || user.email?.split('@')[0] || '',
      'Adventurer'
    );
    return {
      uid: user.uid,
      email: user.email || '',
      displayName,
      photoURL: profile?.photoURL ?? user.photoURL ?? '',
      emailVerified,
      preferredSystem: profile?.preferredSystem ?? '5e-2024',
      providers: linkedProviders,
      isVerifiedForCloudWrite: emailVerified,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, profile, emailVerified, linkedProviders, profileRevision]);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        identity,
        authReady,
        signingIn,
        authError,
        authNotice,
        isSignedIn: Boolean(user),
        emailVerified,
        linkedProviders,
        pendingLinkConflict,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        signInWithGoogle,
        signInWithApple,
        signInWithEmail,
        registerWithEmail,
        sendPasswordReset,
        sendVerificationEmail,
        refreshUserSession,
        updateAccountProfile,
        linkGoogleProvider,
        linkAppleProvider,
        linkEmailPassword,
        unlinkAuthProvider,
        clearPendingLinkConflict,
        signOutUser,
        clearAuthError,
        clearAuthNotice,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
