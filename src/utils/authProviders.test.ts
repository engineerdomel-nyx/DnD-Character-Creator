import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveFirebasePublicConfig } from './authConfig';
import {
  canUnlinkProvider,
  extractLinkedProviders,
  getProviderLabel,
  mapFirebaseAuthError,
  normalizeEmail,
  resolveProtectedRouteStatus,
  sanitizeDisplayName,
  validateAvatarUrl,
  validateEmailInput,
  validatePasswordForLogin,
  validatePasswordForRegistration,
} from './authProviders';

test('resolveFirebasePublicConfig falls back to bundled config and honors VITE_FIREBASE_* overrides', () => {
  const defaults = resolveFirebasePublicConfig({});
  assert.ok(defaults.projectId.length > 0);
  assert.ok(defaults.apiKey.length > 0);
  assert.ok(defaults.firestoreDatabaseId.length > 0);

  const overridden = resolveFirebasePublicConfig({
    VITE_FIREBASE_PROJECT_ID: 'custom-mythos-project',
    VITE_FIREBASE_AUTH_DOMAIN: 'custom-mythos-project.firebaseapp.com',
    VITE_FIREBASE_API_KEY: '   ',
  });
  assert.equal(overridden.projectId, 'custom-mythos-project');
  assert.equal(overridden.authDomain, 'custom-mythos-project.firebaseapp.com');
  assert.equal(overridden.apiKey, defaults.apiKey);
});

test('email validation normalizes and rejects malformed addresses', () => {
  assert.equal(normalizeEmail('  Hero@MythosForge.GG '), 'hero@mythosforge.gg');
  assert.equal(validateEmailInput('hero@mythosforge.gg').valid, true);
  assert.equal(validateEmailInput('').valid, false);
  assert.equal(validateEmailInput('not-an-email').valid, false);
  assert.equal(validateEmailInput('missing@domain').valid, false);
});

test('password validation enforces registration strength and login presence', () => {
  assert.equal(validatePasswordForLogin('').valid, false);
  assert.equal(validatePasswordForLogin('secret12').valid, true);

  assert.equal(validatePasswordForRegistration('short1', 'short1').valid, false);
  assert.equal(
    validatePasswordForRegistration('onlyletters', 'onlyletters').valid,
    false
  );
  assert.equal(
    validatePasswordForRegistration('12345678', '12345678').valid,
    false
  );
  assert.equal(
    validatePasswordForRegistration('Dragon2026!', 'Different2026!').valid,
    false
  );
  assert.equal(
    validatePasswordForRegistration('Dragon2026!', 'Dragon2026!').valid,
    true
  );
});

test('sanitizeDisplayName and validateAvatarUrl block unsafe URLs and clamp strings', () => {
  assert.equal(sanitizeDisplayName('  Elara\nVance  '), 'Elara Vance');
  assert.equal(sanitizeDisplayName('   ', 'Guest Hero'), 'Guest Hero');

  assert.equal(validateAvatarUrl('').valid, true);
  assert.equal(
    validateAvatarUrl('https://cdn.example.com/avatar.png').valid,
    true
  );
  assert.equal(validateAvatarUrl('http://insecure.example.com/a.png').valid, false);
  assert.equal(validateAvatarUrl('javascript:alert(1)').valid, false);
  assert.equal(validateAvatarUrl('data:image/svg+xml,<svg/>').valid, false);
});

test('provider linking and unlinking guardrails prevent account lockout', () => {
  const providers = extractLinkedProviders([
    { providerId: 'google.com' },
    { providerId: 'password' },
    { providerId: 'google.com' },
    { providerId: 'unknown.provider' },
  ]);
  assert.deepEqual(providers, ['google.com', 'password']);

  assert.equal(canUnlinkProvider(['google.com'], 'google.com').allowed, false);
  assert.equal(
    canUnlinkProvider(['google.com', 'password'], 'password').allowed,
    true
  );
  assert.equal(
    canUnlinkProvider(['google.com', 'password'], 'apple.com').allowed,
    false
  );
  assert.equal(getProviderLabel('apple.com'), 'Apple');
});

test('resolveProtectedRouteStatus enforces loading, unauthenticated, unverified, and authorized states', () => {
  assert.equal(
    resolveProtectedRouteStatus({
      authReady: false,
      isSignedIn: false,
      emailVerified: false,
    }),
    'loading'
  );
  assert.equal(
    resolveProtectedRouteStatus({
      authReady: true,
      isSignedIn: false,
      emailVerified: false,
    }),
    'unauthenticated'
  );
  assert.equal(
    resolveProtectedRouteStatus({
      authReady: true,
      isSignedIn: true,
      emailVerified: false,
      requireVerifiedEmail: true,
    }),
    'unverified'
  );
  assert.equal(
    resolveProtectedRouteStatus({
      authReady: true,
      isSignedIn: true,
      emailVerified: false,
      requireVerifiedEmail: false,
    }),
    'authorized'
  );
  assert.equal(
    resolveProtectedRouteStatus({
      authReady: true,
      isSignedIn: true,
      emailVerified: true,
      requireVerifiedEmail: true,
    }),
    'authorized'
  );
});

test('mapFirebaseAuthError translates known auth codes into clear messages', () => {
  assert.match(
    mapFirebaseAuthError({ code: 'auth/invalid-credential' }),
    /Incorrect email or password/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/operation-not-allowed' }),
    /Firebase Console/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/account-exists-with-different-credential' }),
    /link them together/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/email-already-in-use' }),
    /already exists/i
  );
});
