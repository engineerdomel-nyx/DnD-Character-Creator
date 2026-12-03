export type AuthModalMode = 'signin' | 'register' | 'reset';

export type SupportedProviderId = 'google.com' | 'apple.com' | 'password';

export type SessionPersistenceMode = 'local' | 'session';

export type ProtectedRouteStatus =
  | 'loading'
  | 'unauthenticated'
  | 'unverified'
  | 'authorized';

export interface AuthValidationResult {
  valid: boolean;
  error?: string;
}

export interface ProviderDisplayMeta {
  id: SupportedProviderId;
  label: string;
  shortLabel: string;
  description: string;
}

export const SUPPORTED_AUTH_PROVIDERS: Record<
  SupportedProviderId,
  ProviderDisplayMeta
> = {
  'google.com': {
    id: 'google.com',
    label: 'Google',
    shortLabel: 'Google',
    description: 'Sign in with your Google account',
  },
  'apple.com': {
    id: 'apple.com',
    label: 'Apple',
    shortLabel: 'Apple',
    description: 'Sign in with Apple across web and iOS',
  },
  password: {
    id: 'password',
    label: 'Email & Password',
    shortLabel: 'Email',
    description: 'Sign in with your email address and password',
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(raw: string): string {
  return String(raw || '').trim().toLowerCase();
}

export function validateEmailInput(raw: string): AuthValidationResult {
  const email = normalizeEmail(raw);
  if (!email) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validatePasswordForLogin(password: string): AuthValidationResult {
  if (!password || password.length === 0) {
    return { valid: false, error: 'Please enter your password.' };
  }
  if (password.length > 128) {
    return { valid: false, error: 'Password exceeds maximum allowed length.' };
  }
  return { valid: true };
}

export function validatePasswordForRegistration(
  password: string,
  confirmPassword: string
): AuthValidationResult {
  if (!password || password.length < 8) {
    return {
      valid: false,
      error: 'Password must be at least 8 characters long.',
    };
  }
  if (password.length > 128) {
    return { valid: false, error: 'Password must be 128 characters or fewer.' };
  }
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  if (!hasLetter || !hasDigit) {
    return {
      valid: false,
      error: 'Password must include at least one letter and one number.',
    };
  }
  if (password !== confirmPassword) {
    return { valid: false, error: 'Passwords do not match.' };
  }
  return { valid: true };
}

export function sanitizeDisplayName(raw: string, fallback = 'Adventurer'): string {
  const cleaned = String(raw || '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, 80);
  return cleaned || fallback;
}

/**
 * Validates user-supplied profile avatar URLs, allowing only safe https://
 * (or empty to clear) and blocking javascript:, data:, or relative traversal.
 */
export function validateAvatarUrl(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = String(raw || '').trim();
  if (!trimmed) {
    return { valid: true, normalized: '' };
  }
  if (trimmed.length > 512) {
    return {
      valid: false,
      normalized: '',
      error: 'Avatar URL must be 512 characters or fewer.',
    };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return {
        valid: false,
        normalized: '',
        error: 'Avatar URL must begin with https://',
      };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a valid https:// image URL.',
    };
  }
}

export function extractLinkedProviders(
  providerData: ReadonlyArray<{ providerId?: string | null }> | null | undefined
): SupportedProviderId[] {
  if (!Array.isArray(providerData)) return [];
  const seen = new Set<SupportedProviderId>();
  for (const item of providerData) {
    const id = item?.providerId;
    if (id === 'google.com' || id === 'apple.com' || id === 'password') {
      seen.add(id);
    }
  }
  return Array.from(seen);
}

/**
 * Prevents users from unlinking their last remaining sign-in method,
 * which would lock them out of their MythosForge account.
 */
export function canUnlinkProvider(
  linkedProviders: ReadonlyArray<SupportedProviderId>,
  target: SupportedProviderId
): { allowed: boolean; reason?: string } {
  if (!linkedProviders.includes(target)) {
    return { allowed: false, reason: 'This sign-in method is not linked.' };
  }
  if (linkedProviders.length <= 1) {
    return {
      allowed: false,
      reason:
        'You must keep at least one sign-in method connected to your account.',
    };
  }
  return { allowed: true };
}

/**
 * Pure access-control decision function used by ProtectedRoute.
 */
export function resolveProtectedRouteStatus(params: {
  authReady: boolean;
  isSignedIn: boolean;
  emailVerified: boolean;
  requireVerifiedEmail?: boolean;
}): ProtectedRouteStatus {
  if (!params.authReady) return 'loading';
  if (!params.isSignedIn) return 'unauthenticated';
  if (params.requireVerifiedEmail && !params.emailVerified) return 'unverified';
  return 'authorized';
}

export function getProviderLabel(providerId: string): string {
  if (providerId === 'google.com') return 'Google';
  if (providerId === 'apple.com') return 'Apple';
  if (providerId === 'password') return 'Email & Password';
  return providerId;
}

/**
 * Translates Firebase Auth error codes into clear, user-safe messages.
 */
export function mapFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled before completion. Try again when ready.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups for MythosForge and try again.';
    case 'auth/invalid-email':
      return 'That email address format looks invalid. Please check and try again.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Double-check your credentials or use Reset Password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Sign in with your existing method and link additional providers in Options.';
    case 'auth/weak-password':
      return 'Please choose a stronger password (at least 8 characters with letters and numbers).';
    case 'auth/too-many-requests':
      return 'Too many attempts in a short time. Please wait a minute and try again.';
    case 'auth/network-request-failed':
      return 'Network connection unavailable. Check your internet connection and retry.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in Firebase Authentication yet. Enable it in Firebase Console → Authentication → Sign-in method.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists for that email with a different sign-in method. Sign in with your existing method to link them together.';
    case 'auth/credential-already-in-use':
      return 'That sign-in credential is already linked to a different MythosForge account.';
    case 'auth/provider-already-linked':
      return 'That sign-in method is already connected to your account.';
    case 'auth/requires-recent-login':
      return 'For your security, please sign out and sign back in before making this account change.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact your administrator for assistance.';
    default:
      if (err instanceof Error && err.message) {
        return err.message;
      }
      return 'Unable to complete authentication right now. Please try again.';
  }
}
