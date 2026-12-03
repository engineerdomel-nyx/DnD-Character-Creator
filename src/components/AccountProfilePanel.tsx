import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  KeyRound,
  Link2,
  Loader2,
  MailCheck,
  RefreshCw,
  Save,
  Unlink,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SYSTEM_LABELS } from '../engine/rulesMath';
import type { GameSystem } from '../types/ttrpg';
import {
  canUnlinkProvider,
  SUPPORTED_AUTH_PROVIDERS,
  validateAvatarUrl,
  validatePasswordForRegistration,
  type SupportedProviderId,
} from '../utils/authProviders';

interface AccountProfilePanelProps {
  onDisplayNameSaved?: (name: string) => void;
}

const SYSTEM_OPTIONS: GameSystem[] = ['5e-2024', '5e-2014', 'pf2e', 'pf1e'];

export const AccountProfilePanel: React.FC<AccountProfilePanelProps> = ({
  onDisplayNameSaved,
}) => {
  const {
    user,
    identity,
    emailVerified,
    linkedProviders,
    signingIn,
    updateAccountProfile,
    sendVerificationEmail,
    refreshUserSession,
    sendPasswordReset,
    linkGoogleProvider,
    linkAppleProvider,
    linkEmailPassword,
    unlinkAuthProvider,
    clearAuthError,
  } = useAuth();

  const [displayName, setDisplayName] = useState(identity?.displayName || '');
  const [photoURL, setPhotoURL] = useState(identity?.photoURL || '');
  const [preferredSystem, setPreferredSystem] = useState<GameSystem>(
    identity?.preferredSystem || '5e-2024'
  );
  const [profileError, setProfileError] = useState('');

  const [showLinkPasswordForm, setShowLinkPasswordForm] = useState(false);
  const [linkPassword, setLinkPassword] = useState('');
  const [linkConfirmPassword, setLinkConfirmPassword] = useState('');
  const [linkFormError, setLinkFormError] = useState('');

  useEffect(() => {
    if (identity) {
      setDisplayName(identity.displayName);
      setPhotoURL(identity.photoURL);
      setPreferredSystem(identity.preferredSystem);
    }
  }, [identity]);

  if (!user || !identity) return null;

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileError('');
    clearAuthError();
    const avatarCheck = validateAvatarUrl(photoURL);
    if (!avatarCheck.valid) {
      setProfileError(avatarCheck.error || 'Avatar URL must use https://');
      return;
    }
    const ok = await updateAccountProfile({
      displayName,
      photoURL: avatarCheck.normalized,
      preferredSystem,
    });
    if (ok && onDisplayNameSaved && displayName.trim()) {
      onDisplayNameSaved(displayName.trim());
    }
  }

  async function handleLinkEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLinkFormError('');
    clearAuthError();
    const passCheck = validatePasswordForRegistration(
      linkPassword,
      linkConfirmPassword
    );
    if (!passCheck.valid) {
      setLinkFormError(passCheck.error || 'Invalid password.');
      return;
    }
    const ok = await linkEmailPassword(
      identity?.email || user?.email || '',
      linkPassword,
      linkConfirmPassword
    );
    if (ok) {
      setShowLinkPasswordForm(false);
      setLinkPassword('');
      setLinkConfirmPassword('');
    }
  }

  const providerOrder: SupportedProviderId[] = [
    'google.com',
    'apple.com',
    'password',
  ];

  return (
    <div
      data-testid="account-profile-panel"
      className="pt-3 mt-3 border-t border-[#363140] space-y-5"
    >
      {/* Email Verification Alert for Unverified Email/Password Accounts */}
      {!emailVerified && (
        <div
          role="status"
          data-testid="email-verification-banner"
          className="p-3.5 rounded-xl bg-[#2A1D10] border border-[#D99A32]/65 space-y-2.5"
        >
          <div className="flex items-start gap-2.5">
            <MailCheck className="w-4 h-4 text-[#FCE4A6] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <div className="font-bold text-[#FCE4A6]">
                Email Verification Required for Cloud Sync
              </div>
              <p className="text-[#DFD3BF] leading-relaxed">
                Verify <strong>{identity.email}</strong> via the link sent to your inbox to unlock Cloud Firestore saves, campaign hosting, and cross-device sync.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-6">
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void refreshUserSession()}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${signingIn ? 'animate-spin' : ''}`} />
              Refresh Verification
            </button>
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void sendVerificationEmail()}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] hover:bg-[#2B2635] text-[#F1E8D8] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
            >
              Resend Verification Email
            </button>
          </div>
        </div>
      )}

      {/* User Profile Management Form */}
      <form onSubmit={handleSaveProfile} className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8B95C]">
          <UserIcon className="w-3.5 h-3.5" />
          Profile &amp; Preferences
        </div>

        {profileError && (
          <div
            role="alert"
            className="px-3 py-2 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896]"
          >
            {profileError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="profile-display-name"
              className="block text-xs font-semibold text-[#DFD3BF] mb-1"
            >
              Display Name
            </label>
            <input
              id="profile-display-name"
              type="text"
              maxLength={80}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your adventurer or DM name"
              className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-xs sm:text-sm text-[#F6EEE0]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-preferred-system"
              className="block text-xs font-semibold text-[#DFD3BF] mb-1"
            >
              Preferred RPG System
            </label>
            <select
              id="profile-preferred-system"
              value={preferredSystem}
              onChange={(e) => setPreferredSystem(e.target.value as GameSystem)}
              className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-xs sm:text-sm text-[#F6EEE0]"
            >
              {SYSTEM_OPTIONS.map((sys) => (
                <option key={sys} value={sys}>
                  {SYSTEM_LABELS[sys]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-avatar-url"
            className="block text-xs font-semibold text-[#DFD3BF] mb-1"
          >
            Avatar Image URL (optional, https:// only)
          </label>
          <input
            id="profile-avatar-url"
            type="url"
            maxLength={512}
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="https://..."
            className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#100E15] border border-[#3B3446] focus:border-[#D99A32] focus:outline-none text-xs sm:text-sm text-[#F6EEE0]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-[11px] text-[#9A8F7E] font-mono-tabular">
            Account ID: {identity.uid.slice(0, 12)}…
          </span>
          <button
            type="submit"
            disabled={signingIn}
            data-testid="save-profile-btn"
            className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            {signingIn ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Save Profile
          </button>
        </div>
      </form>

      {/* Connected Sign-In Providers (Account Linking) */}
      <div className="pt-4 border-t border-[#2E2938] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8B95C]">
            <Link2 className="w-3.5 h-3.5" />
            Connected Sign-In Methods
          </div>
          {linkedProviders.includes('password') && identity.email && (
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void sendPasswordReset(identity.email)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8B95C] hover:text-[#FCE4A6] cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Send Password Reset Email
            </button>
          )}
        </div>

        <p className="text-xs text-[#A99E8D]">
          Connect multiple providers to one MythosForge account so you can sign in seamlessly across PC, Android, and iOS without duplicate accounts.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {providerOrder.map((pid) => {
            const meta = SUPPORTED_AUTH_PROVIDERS[pid];
            const isLinked = linkedProviders.includes(pid);
            const unlinkCheck = canUnlinkProvider(linkedProviders, pid);
            return (
              <div
                key={pid}
                className="p-3 rounded-xl bg-[#121018] border border-[#2F2A37] flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#F6EEE0]">
                      {meta.label}
                    </span>
                    {isLinked ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/60 text-[10px] font-semibold text-emerald-300">
                        <CheckCircle2 className="w-3 h-3" />
                        Linked
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-[#1E1B26] border border-[#3B3446] text-[10px] font-semibold text-[#9A8F7E]">
                        Not linked
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#9A8F7E] leading-snug">
                    {meta.description}
                  </p>
                </div>

                {isLinked ? (
                  <button
                    type="button"
                    disabled={signingIn || !unlinkCheck.allowed}
                    title={unlinkCheck.reason || `Disconnect ${meta.label}`}
                    onClick={() => void unlinkAuthProvider(pid)}
                    className="min-h-[34px] w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#3B3446] bg-[#1A1822] hover:bg-[#2A2436] text-[#DFD3BF] text-[11px] font-semibold transition-all disabled:opacity-40 cursor-pointer"
                  >
                    <Unlink className="w-3 h-3" />
                    {unlinkCheck.allowed ? 'Disconnect' : 'Primary Method'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={signingIn}
                    onClick={() => {
                      if (pid === 'google.com') void linkGoogleProvider();
                      else if (pid === 'apple.com') void linkAppleProvider();
                      else setShowLinkPasswordForm((v) => !v);
                    }}
                    className="min-h-[34px] w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D99A32]/50 bg-[#231B12] hover:bg-[#312415] text-[#FCE4A6] text-[11px] font-bold transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <Link2 className="w-3 h-3" />
                    Link {meta.shortLabel}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Inline Link Email & Password Form */}
        {showLinkPasswordForm && !linkedProviders.includes('password') && (
          <form
            onSubmit={handleLinkEmailSubmit}
            className="p-3.5 rounded-xl bg-[#14111B] border border-[#D99A32]/45 space-y-2.5"
          >
            <div className="text-xs font-bold text-[#F8E3B5]">
              Set a Password for {identity.email}
            </div>
            {linkFormError && (
              <div
                role="alert"
                className="px-3 py-1.5 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896]"
              >
                {linkFormError}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="password"
                aria-label="New account password"
                autoComplete="new-password"
                value={linkPassword}
                onChange={(e) => setLinkPassword(e.target.value)}
                placeholder="New password (8+ chars, letters & numbers)"
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#100E15] border border-[#3B3446] text-xs text-[#F6EEE0]"
              />
              <input
                type="password"
                aria-label="Confirm new account password"
                autoComplete="new-password"
                value={linkConfirmPassword}
                onChange={(e) => setLinkConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#100E15] border border-[#3B3446] text-xs text-[#F6EEE0]"
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowLinkPasswordForm(false);
                  setLinkFormError('');
                }}
                className="min-h-[34px] px-3 py-1.5 rounded-lg text-xs text-[#B5A996] hover:text-[#F6EEE0] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={signingIn}
                className="min-h-[34px] px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                Connect Password
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
