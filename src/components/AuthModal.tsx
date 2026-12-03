import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  User as UserIcon,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  getProviderLabel,
  validateEmailInput,
  validatePasswordForLogin,
  validatePasswordForRegistration,
  type AuthModalMode,
  type SessionPersistenceMode,
} from '../utils/authProviders';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalMode,
    closeAuthModal,
    signingIn,
    authError,
    authNotice,
    pendingLinkConflict,
    clearAuthError,
    clearAuthNotice,
    clearPendingLinkConflict,
    signInWithGoogle,
    signInWithApple,
    signInWithEmail,
    registerWithEmail,
    sendPasswordReset,
  } = useAuth();

  const [mode, setMode] = useState<AuthModalMode>(authModalMode);
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (authModalOpen) {
      setMode(authModalMode);
      setLocalError('');
    }
  }, [authModalOpen, authModalMode]);

  useEffect(() => {
    if (authModalOpen && pendingLinkConflict?.email) {
      setEmail((prev) => prev || pendingLinkConflict.email);
    }
  }, [authModalOpen, pendingLinkConflict]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !signingIn) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, signingIn, closeAuthModal]);

  if (!authModalOpen) return null;

  const persistence: SessionPersistenceMode = rememberDevice ? 'local' : 'session';
  const activeError = localError || authError;

  function switchMode(next: AuthModalMode) {
    setMode(next);
    setLocalError('');
    clearAuthError();
    clearAuthNotice();
  }

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    const emailCheck = validateEmailInput(email);
    if (!emailCheck.valid) {
      setLocalError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }
    const passCheck = validatePasswordForLogin(password);
    if (!passCheck.valid) {
      setLocalError(passCheck.error || 'Please enter your password.');
      return;
    }
    await signInWithEmail(email, password, persistence);
  }

  async function handleEmailRegister(e: React.FormEvent) {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    const emailCheck = validateEmailInput(email);
    if (!emailCheck.valid) {
      setLocalError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }
    const passCheck = validatePasswordForRegistration(password, confirmPassword);
    if (!passCheck.valid) {
      setLocalError(passCheck.error || 'Please review your password.');
      return;
    }
    await registerWithEmail(
      email,
      password,
      confirmPassword,
      displayName,
      persistence
    );
  }

  async function handlePasswordReset(e: React.FormEvent) {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    const emailCheck = validateEmailInput(email);
    if (!emailCheck.valid) {
      setLocalError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }
    await sendPasswordReset(email);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !signingIn) closeAuthModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mythos-auth-modal-title"
        data-testid="auth-modal"
        className="relative w-full max-w-md rounded-2xl bg-[#16141C] border border-[#D99A32]/55 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#D99A32]/30 bg-gradient-to-r from-[#211A14] via-[#1A1721] to-[#1D1528] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#FCE4A6]" />
            </div>
            <div className="min-w-0">
              <h2
                id="mythos-auth-modal-title"
                className="font-display text-base sm:text-lg font-bold text-[#F8E3B5] leading-tight"
              >
                {mode === 'signin'
                  ? 'Sign In'
                  : mode === 'register'
                    ? 'Create Account'
                    : 'Reset Password'}
              </h2>
              <p className="text-xs text-[#BEB2A0] leading-snug">
                MythosForge · Sync characters, campaigns &amp; maps
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close authentication modal"
            disabled={signingIn}
            onClick={closeAuthModal}
            className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-[#B5A996] hover:text-[#F8E3B5] hover:bg-[#2A2633] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="grid grid-cols-3 gap-1 p-2 bg-[#121018] border-b border-[#2F2A37]"
        >
          {(
            [
              { id: 'signin', label: 'Sign In' },
              { id: 'register', label: 'Create Account' },
              { id: 'reset', label: 'Reset Password' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`auth-tab-${tab.id}`}
                onClick={() => switchMode(tab.id)}
                className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2E2110] text-[#FCE4A6] border border-[#D99A32]/70 shadow-sm'
                    : 'text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#1E1B26] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {pendingLinkConflict && (
            <div
              role="status"
              className="p-3 rounded-xl bg-[#271C10] border border-[#D99A32]/65 text-xs text-[#F8E3B5] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#E8B95C]" />
                  Link Your Existing Account
                </span>
                <button
                  type="button"
                  onClick={clearPendingLinkConflict}
                  className="text-[11px] text-[#CBBFA9] hover:text-white underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-[#DFD3BF] leading-relaxed">
                An account already exists for <strong>{pendingLinkConflict.email}</strong>. Sign in with your existing method below and we will automatically link{' '}
                <strong>{getProviderLabel(pendingLinkConflict.incomingProviderId)}</strong> to your account without creating duplicates.
              </p>
            </div>
          )}

          {activeError && (
            <div
              role="alert"
              data-testid="auth-error-banner"
              className="px-3.5 py-2.5 rounded-xl bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896] leading-relaxed"
            >
              {activeError}
            </div>
          )}

          {authNotice && (
            <div
              role="status"
              data-testid="auth-notice-banner"
              className="px-3.5 py-2.5 rounded-xl bg-emerald-950/65 border border-emerald-700/70 text-xs text-emerald-200 flex items-start gap-2 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{authNotice}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === 'signin' && (
            <form onSubmit={handleEmailSignIn} noValidate className="space-y-3.5">
              <div>
                <label
                  htmlFor="auth-signin-email"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-signin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adventurer@example.com"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="auth-signin-password"
                    className="block text-xs font-semibold text-[#DFD3BF]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('reset')}
                    className="text-[11px] font-semibold text-[#E8B95C] hover:text-[#FCE4A6] cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-signin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full min-h-[42px] pl-9 pr-10 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#A99E8D] hover:text-[#F1E8D8] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#CBBFA9] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="rounded border-[#544A61] bg-[#100E15] text-[#D99A32] focus:ring-[#D99A32]"
                />
                <span>Keep me signed in on this device</span>
              </label>

              <button
                type="submit"
                disabled={signingIn}
                data-testid="auth-submit-signin"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all disabled:opacity-50 cursor-pointer"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                {signingIn ? 'Signing In...' : 'Sign In with Email'}
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleEmailRegister} noValidate className="space-y-3">
              <div>
                <label
                  htmlFor="auth-register-name"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Display Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-register-name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Seraphina Vance"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-register-email"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-register-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adventurer@example.com"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-register-password"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-register-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters with letters & numbers"
                    className="w-full min-h-[42px] pl-9 pr-10 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#A99E8D] hover:text-[#F1E8D8] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-register-confirm"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-register-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#CBBFA9] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="rounded border-[#544A61] bg-[#100E15] text-[#D99A32] focus:ring-[#D99A32]"
                />
                <span>Keep me signed in on this device</span>
              </label>

              <button
                type="submit"
                disabled={signingIn}
                data-testid="auth-submit-register"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all disabled:opacity-50 cursor-pointer"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                {signingIn ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}

          {/* PASSWORD RESET FORM */}
          {mode === 'reset' && (
            <form onSubmit={handlePasswordReset} noValidate className="space-y-3.5">
              <p className="text-xs text-[#CBBFA9] leading-relaxed">
                Enter the email address linked to your MythosForge account and we&apos;ll send a secure password reset link.
              </p>
              <div>
                <label
                  htmlFor="auth-reset-email"
                  className="block text-xs font-semibold text-[#DFD3BF] mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A99E8D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adventurer@example.com"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-sm text-[#F6EEE0] placeholder:text-[#756C7D]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={signingIn}
                data-testid="auth-submit-reset"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all disabled:opacity-50 cursor-pointer"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                {signingIn ? 'Sending Reset Link...' : 'Send Password Reset Email'}
              </button>
            </form>
          )}

          {/* OAuth Provider Section */}
          {mode !== 'reset' && (
            <>
              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-[#2F2A37]" />
                <span className="px-3 text-[11px] uppercase tracking-wider text-[#9A8F7E] font-semibold">
                  Or continue with
                </span>
                <div className="flex-grow border-t border-[#2F2A37]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={signingIn}
                  data-testid="auth-google-btn"
                  onClick={() => void signInWithGoogle(persistence)}
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#221F2A] hover:bg-[#2E2A39] border border-[#D99A32]/40 text-[#F6EEE0] text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 rounded-full bg-white text-[#111014] text-[10px] font-black flex items-center justify-center shrink-0"
                  >
                    G
                  </span>
                  Continue with Google
                </button>

                <button
                  type="button"
                  disabled={signingIn}
                  data-testid="auth-apple-btn"
                  onClick={() => void signInWithApple(persistence)}
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#221F2A] hover:bg-[#2E2A39] border border-[#544A61]/70 text-[#F6EEE0] text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 shrink-0 text-[#F6EEE0]"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  Continue with Apple
                </button>
              </div>
            </>
          )}

          {/* Guest Mode Footer */}
          <div className="pt-2 border-t border-[#2A2532] flex items-center justify-between gap-2 text-[11px] text-[#9A8F7E]">
            <span>Starter sheets &amp; rules remain available in Guest Mode.</span>
            <button
              type="button"
              disabled={signingIn}
              onClick={closeAuthModal}
              className="text-[#E8B95C] hover:text-[#FCE4A6] font-semibold whitespace-nowrap cursor-pointer"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
