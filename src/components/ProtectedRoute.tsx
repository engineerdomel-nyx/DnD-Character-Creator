import React from 'react';
import {
  Loader2,
  LogIn,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { resolveProtectedRouteStatus } from '../utils/authProviders';

interface ProtectedRouteProps {
  title: string;
  description: string;
  testId?: string;
  requireVerifiedEmail?: boolean;
  bypass?: boolean;
  guestFallbackLabel?: string;
  onGuestFallback?: () => void;
  children: React.ReactNode;
}

/**
 * Guards protected workspaces (e.g., Dungeon Master Sanctum, live campaigns,
 * tactical maps, combat rooms) with clear loading, unauthenticated, and
 * email-verification states without breaking guest-accessible features.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  title,
  description,
  testId = 'protected-route-gate',
  requireVerifiedEmail = false,
  bypass = false,
  guestFallbackLabel,
  onGuestFallback,
  children,
}) => {
  const {
    user,
    authReady,
    isSignedIn,
    emailVerified,
    signingIn,
    authError,
    authNotice,
    openAuthModal,
    sendVerificationEmail,
    refreshUserSession,
    signOutUser,
  } = useAuth();

  if (bypass) {
    return <>{children}</>;
  }

  const status = resolveProtectedRouteStatus({
    authReady,
    isSignedIn,
    emailVerified,
    requireVerifiedEmail,
  });

  if (status === 'loading') {
    return (
      <section
        data-testid={`${testId}-loading`}
        role="status"
        aria-live="polite"
        className="mf-card max-w-xl mx-auto rounded-2xl p-8 text-center space-y-3"
      >
        <div className="w-12 h-12 rounded-xl mx-auto bg-[#231E2C] border border-[#D99A32]/45 flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-[#E8B95C] animate-spin" />
        </div>
        <h2 className="font-display text-lg font-bold text-[#F6EEE0]">
          Restoring Your MythosForge Session…
        </h2>
        <p className="text-xs sm:text-sm text-[#B5A996]">
          Verifying your saved credentials and cloud sync state.
        </p>
      </section>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <section
        data-testid={testId}
        className="mf-card max-w-xl mx-auto rounded-2xl p-6 sm:p-8 text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-xl mx-auto bg-[#2E2110] border border-[#E8B95C]/70 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-[#FCE4A6]" />
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold mf-title-gold">
          {title}
        </h2>
        <p className="text-sm text-[#D4C8B4] leading-relaxed">{description}</p>
        {authError && (
          <div
            role="alert"
            className="px-3 py-2 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896]"
          >
            {authError}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={signingIn}
            data-testid={`${testId}-signin-btn`}
            onClick={() => openAuthModal('signin')}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
          <button
            type="button"
            disabled={signingIn}
            data-testid={`${testId}-register-btn`}
            onClick={() => openAuthModal('register')}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D99A32]/55 bg-[#231C16] hover:bg-[#2F251B] text-[#FCE4A6] text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            Create Account
          </button>
          {guestFallbackLabel && onGuestFallback && (
            <button
              type="button"
              onClick={onGuestFallback}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D99A32]/40 bg-[#1A1820] hover:bg-[#2F2A37] text-[#F1E8D8] text-xs font-semibold transition-all cursor-pointer"
            >
              {guestFallbackLabel}
            </button>
          )}
        </div>
      </section>
    );
  }

  if (status === 'unverified') {
    return (
      <section
        data-testid={`${testId}-unverified`}
        className="mf-card max-w-xl mx-auto rounded-2xl p-6 sm:p-8 text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-xl mx-auto bg-[#2E2110] border border-[#E8B95C]/70 flex items-center justify-center">
          <MailCheck className="w-6 h-6 text-[#FCE4A6]" />
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold mf-title-gold">
          Verify Your Email to Unlock Cloud Sync
        </h2>
        <p className="text-sm text-[#D4C8B4] leading-relaxed">
          You are signed in as <strong className="text-[#F8E3B5]">{user?.email}</strong>. Click the verification link sent to your inbox to enable protected Dungeon Master campaigns, tactical maps, and real-time Cloud Firestore syncing.
        </p>
        {authError && (
          <div
            role="alert"
            className="px-3 py-2 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896]"
          >
            {authError}
          </div>
        )}
        {authNotice && (
          <div
            role="status"
            className="px-3 py-2 rounded-lg bg-emerald-950/60 border border-emerald-700/70 text-xs text-emerald-200"
          >
            {authNotice}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={signingIn}
            onClick={() => void refreshUserSession()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${signingIn ? 'animate-spin' : ''}`} />
            I&apos;ve Verified — Refresh
          </button>
          <button
            type="button"
            disabled={signingIn}
            onClick={() => void sendVerificationEmail()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] hover:bg-[#2F2A37] text-[#F1E8D8] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
          >
            Resend Verification Email
          </button>
          {guestFallbackLabel && onGuestFallback && (
            <button
              type="button"
              onClick={onGuestFallback}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#3B3446] bg-[#16141C] hover:bg-[#24212C] text-[#D4C8B4] text-xs font-semibold transition-all cursor-pointer"
            >
              {guestFallbackLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[#B5A996] hover:text-[#F8E3B5] text-xs font-semibold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </section>
    );
  }

  return <>{children}</>;
};
