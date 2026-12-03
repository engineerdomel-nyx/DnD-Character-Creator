import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Copy,
  Eye,
  FilePlus2,
  FileText,
  HardDrive,
  LayoutGrid,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  Printer,
  ShieldCheck,
  Smartphone,
  Swords,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SYSTEM_SHORT_LABELS } from '../engine/rulesMath';
import {
  deleteUserCustomSheet,
  loadUserCustomSheets,
  saveUserCustomSheet,
} from '../services/firestoreSync';
import {
  getOfflineScope,
  loadOfflineCustomSheets,
  saveOfflineCustomSheets,
  type OfflineVaultSummary,
} from '../services/offlineDb';
import { AccountProfilePanel } from './AccountProfilePanel';
import {
  GildedCorners,
  MYTHOS_REALM_ART,
  RealmBannerBackdrop,
} from './OrnateFrameAccents';
import { PWAInstallButton } from './PWAInstallButton';
import { OFFLINE_DATA_CAPABILITIES } from '../services/offlineSyncEngine';
import type { Campaign, CharacterSheet, TacticalMap } from '../types/ttrpg';
import {
  createCustomSheetFromPreset,
  normalizeCustomSheetTemplate,
  type CustomCharacterSheetTemplate,
} from '../utils/customSheetBlocks';

const CUSTOM_SHEET_STORAGE_KEY = 'tome_custom_character_sheets';

interface OptionsViewProps {
  initialJoinInput?: string;
  userName: string;
  onChangeUserName: (name: string) => void;
  characters: CharacterSheet[];
  activeCharacterId: string;
  joinedCampaigns: Campaign[];
  savedMaps: TacticalMap[];
  isOnline?: boolean;
  hasPendingCloudWrites?: boolean;
  offlineCacheEnabled?: boolean;
  offlineVaultSummary?: OfflineVaultSummary | null;
  isSyncingOfflineQueue?: boolean;
  unresolvedConflictsCount?: number;
  lastCampaignAutoSaveAt?: number | null;
  onSyncOfflineNow?: () => void;
  onOpenConflicts?: () => void;
  onSaveCampaignNow?: () => void;
  pwaAppVersion?: string;
  pwaSwRegistered?: boolean;
  pwaNeedRefresh?: boolean;
  pwaCheckingForUpdate?: boolean;
  pwaUpdateStatusNote?: string;
  onCheckForPwaUpdate?: () => void;
  onApplyPwaUpdate?: () => void;
  onJoinCampaign: (payload: {
    joinLinkOrCode: string;
    playerName: string;
    characterId?: string;
    characterName?: string;
  }) => Promise<{ campaign?: Campaign; error?: string }>;
  onEnterJoinedCampaign: (campaign: Campaign) => void;
  onOpenCustomSheetWindow: (sheetId?: string) => void;
  customSheetsRefreshNonce?: number;
}

export const OptionsView: React.FC<OptionsViewProps> = ({
  initialJoinInput = '',
  userName,
  onChangeUserName,
  characters,
  activeCharacterId,
  joinedCampaigns,
  savedMaps,
  isOnline = true,
  hasPendingCloudWrites = false,
  offlineCacheEnabled = false,
  offlineVaultSummary = null,
  isSyncingOfflineQueue = false,
  unresolvedConflictsCount = 0,
  lastCampaignAutoSaveAt = null,
  onSyncOfflineNow,
  onOpenConflicts,
  onSaveCampaignNow,
  pwaAppVersion,
  pwaSwRegistered = false,
  pwaNeedRefresh = false,
  pwaCheckingForUpdate = false,
  pwaUpdateStatusNote = '',
  onCheckForPwaUpdate,
  onApplyPwaUpdate,
  onJoinCampaign,
  onEnterJoinedCampaign,
  onOpenCustomSheetWindow,
  customSheetsRefreshNonce = 0,
}) => {
  const {
    user,
    identity,
    authReady,
    isSignedIn,
    emailVerified,
    signingIn,
    authError,
    authNotice,
    openAuthModal,
    signOutUser,
  } = useAuth();
  const [joinLinkInput, setJoinLinkInput] = useState(initialJoinInput);
  const [selectedCharId, setSelectedCharId] = useState(
    activeCharacterId || characters[0]?.id || ''
  );
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState('');
  const [joinedBanner, setJoinedBanner] = useState<Campaign | null>(null);
  const [customSheets, setCustomSheets] = useState<CustomCharacterSheetTemplate[]>(
    () => {
      try {
        const raw = localStorage.getItem(CUSTOM_SHEET_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return (parsed as CustomCharacterSheetTemplate[]).map(
              normalizeCustomSheetTemplate
            );
          }
        }
      } catch {
        // ignore storage errors
      }
      return [];
    }
  );
  const [customSheetsNotice, setCustomSheetsNotice] = useState('');

  useEffect(() => {
    let active = true;
    // Read latest localStorage immediately when builder closes or Options mounts
    try {
      const raw = localStorage.getItem(CUSTOM_SHEET_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomSheets(
            (parsed as CustomCharacterSheetTemplate[]).map(
              normalizeCustomSheetTemplate
            )
          );
        }
      }
    } catch {
      // ignore storage errors
    }

    const scope = getOfflineScope(isSignedIn ? user?.uid : null);
    loadOfflineCustomSheets(scope)
      .then((record) => {
        if (!active || !record || record.sheets.length === 0) return;
        setCustomSheets(record.sheets.map(normalizeCustomSheetTemplate));
      })
      .catch(() => {});

    if (isSignedIn && user) {
      loadUserCustomSheets(user.uid)
        .then((remote) => {
          if (!active || remote.length === 0) return;
          setCustomSheets(remote.map(normalizeCustomSheetTemplate));
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [isSignedIn, user?.uid, customSheetsRefreshNonce]);

  function persistCustomSheetsList(next: CustomCharacterSheetTemplate[]) {
    setCustomSheets(next);
    try {
      localStorage.setItem(CUSTOM_SHEET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    const scope = getOfflineScope(isSignedIn ? user?.uid : null);
    void saveOfflineCustomSheets(scope, next);
  }

  function handleCreateCustomSheetFromOptions() {
    const activeChar = characters.find((c) => c.id === activeCharacterId);
    const created = createCustomSheetFromPreset(
      `Custom Sheet ${customSheets.length + 1}`,
      activeChar?.system ?? '5e-2024',
      activeChar?.name ?? userName ?? 'Adventurer',
      'full'
    );
    const next = [created, ...customSheets];
    persistCustomSheetsList(next);
    if (isSignedIn && user) {
      void saveUserCustomSheet(user.uid, created).catch(() => {});
    }
    onOpenCustomSheetWindow(created.id);
  }

  function handleDuplicateCustomSheetFromOptions(sheet: CustomCharacterSheetTemplate) {
    const copy: CustomCharacterSheetTemplate = {
      ...sheet,
      id: `csheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${sheet.name} (Copy)`,
      updatedAt: new Date().toISOString().slice(0, 10),
      blocks: sheet.blocks.map((b) => ({
        ...b,
        id: `${b.id}-cp-${Math.random().toString(36).slice(2, 5)}`,
        rows: b.rows.map((r) => ({ ...r })),
        spells: b.spells ? b.spells.map((sp) => ({ ...sp })) : undefined,
        subBlocks: b.subBlocks
          ? b.subBlocks.map((sb) => ({
              ...sb,
              rows: sb.rows.map((r) => ({ ...r })),
            }))
          : undefined,
      })),
    };
    const next = [copy, ...customSheets];
    persistCustomSheetsList(next);
    if (isSignedIn && user) {
      void saveUserCustomSheet(user.uid, copy).catch(() => {});
    }
    setCustomSheetsNotice(`Duplicated "${sheet.name}".`);
    window.setTimeout(() => setCustomSheetsNotice(''), 2500);
  }

  function handleDeleteCustomSheetFromOptions(sheet: CustomCharacterSheetTemplate) {
    if (customSheets.length <= 1) {
      setCustomSheetsNotice('Keep at least one custom sheet in your workspace.');
      window.setTimeout(() => setCustomSheetsNotice(''), 2500);
      return;
    }
    const next = customSheets.filter((s) => s.id !== sheet.id);
    persistCustomSheetsList(next);
    if (isSignedIn && user) {
      void deleteUserCustomSheet(user.uid, sheet.id).catch(() => {});
    }
    setCustomSheetsNotice(`Deleted "${sheet.name}".`);
    window.setTimeout(() => setCustomSheetsNotice(''), 2500);
  }

  useEffect(() => {
    if (initialJoinInput) {
      setJoinLinkInput(initialJoinInput);
    }
  }, [initialJoinInput]);

  useEffect(() => {
    if (!selectedCharId && characters.length > 0) {
      setSelectedCharId(activeCharacterId || characters[0].id);
    }
  }, [activeCharacterId, characters, selectedCharId]);

  async function handleSubmitJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!isSignedIn) {
      setJoinError('Sign in to your MythosForge account first to join a campaign.');
      return;
    }
    if (!joinLinkInput.trim()) {
      setJoinError('Paste a shareable campaign link or invite code first.');
      return;
    }
    setJoining(true);
    setJoinError('');
    setJoinedBanner(null);

    const chosenChar = characters.find((c) => c.id === selectedCharId);
    const result = await onJoinCampaign({
      joinLinkOrCode: joinLinkInput.trim(),
      playerName: userName.trim() || 'Adventurer',
      characterId: chosenChar?.id,
      characterName: chosenChar?.name,
    });

    setJoining(false);
    if (result.error) {
      setJoinError(result.error);
      return;
    }
    if (result.campaign) {
      setJoinedBanner(result.campaign);
      setJoinLinkInput('');
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <section className="mf-card rounded-xl overflow-hidden">
        <div className="relative border-b border-[#D99A32]/35 px-4 sm:px-5 py-4 sm:py-5 overflow-hidden">
          <RealmBannerBackdrop
            imageSrc={MYTHOS_REALM_ART.forgeOptions}
            tone="gold"
            variant="header"
            objectPosition="object-right"
          />
          <GildedCorners tone="gold" size="sm" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              ◆ Player &amp; Tabletop Configuration
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5">
              Options &amp; Campaign Access
            </h1>
            <p className="text-sm text-[#E5DAC6] mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              Join a Dungeon Master&apos;s campaign with a shareable invite link, manage your joined campaigns, or design a printable Custom Character Sheet.
            </p>
          </div>
        </div>
      </section>

      {/* MythosForge Account & Security Card */}
      <section
        id="options-account-security"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="gold" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2A1F10] border border-[#E8B95C]/70 shadow-[0_0_16px_rgba(217,154,50,0.32)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#FCE4A6]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
                Account &amp; Ownership Security
              </h2>
              <p className="text-xs text-[#B5A996]">
                Characters, campaigns, tactical maps, uploaded PDFs, and DM table permissions are tied to your verified account.
              </p>
            </div>
          </div>

          {!authReady ? (
            <div className="inline-flex items-center gap-2 px-3 py-2 text-xs text-[#CBBFA9]">
              <Loader2 className="w-4 h-4 animate-spin text-[#E8B95C]" />
              Restoring session…
            </div>
          ) : isSignedIn ? (
            <button
              type="button"
              data-testid="options-signout-btn"
              onClick={() => void signOutUser()}
              className="w-full sm:w-auto min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] hover:bg-[#2F2A37] text-[#F1E8D8] text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-[#E8B95C]" />
              Sign Out
            </button>
          ) : (
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                disabled={signingIn}
                data-testid="options-signin-btn"
                onClick={() => openAuthModal('signin')}
                className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                {signingIn ? 'Signing In...' : 'Sign In'}
              </button>
              <button
                type="button"
                disabled={signingIn}
                data-testid="options-register-btn"
                onClick={() => openAuthModal('register')}
                className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D99A32]/55 bg-[#231C16] hover:bg-[#2F251B] text-[#FCE4A6] text-xs font-bold transition-all whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                Create Account
              </button>
            </div>
          )}
        </div>
        <div className="px-4 sm:px-5 py-3.5 space-y-2 text-xs sm:text-sm text-[#DFD3BF]">
          {isSignedIn && user ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {identity?.photoURL || user.photoURL ? (
                    <img
                      src={identity?.photoURL || user.photoURL || ''}
                      alt={identity?.displayName || 'Account avatar'}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full border border-[#D99A32]/60 object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#2E2110] border border-[#D99A32]/60 flex items-center justify-center text-xs font-bold text-[#F8E3B5] shrink-0">
                      {(identity?.displayName || user.email || 'A')
                        .slice(0, 1)
                        .toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-semibold text-[#F6EEE0] truncate">
                      {identity?.displayName || user.displayName || 'MythosForge Adventurer'}
                    </div>
                    <div className="text-xs text-[#A99E8D] truncate">
                      {user.email}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${
                      emailVerified
                        ? 'bg-emerald-950/60 border-emerald-700/70 text-emerald-300'
                        : 'bg-[#2E2110] border-[#D99A32]/70 text-[#FCE4A6]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {emailVerified
                      ? 'Verified Account Ownership'
                      : 'Pending Email Verification'}
                  </span>
                  <span
                    data-testid="cloud-sync-badge"
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${
                      !isOnline
                        ? 'bg-[#361509] border-[#E85B24]/70 text-[#FDB896]'
                        : !emailVerified
                          ? 'bg-[#2A2533] border-[#544A61] text-[#D4C8B4]'
                          : hasPendingCloudWrites
                            ? 'bg-[#2E2110] border-[#D99A32]/70 text-[#FCE4A6]'
                            : 'bg-[#1D1530] border-[#8B5CF6]/60 text-[#D8C4FF]'
                    }`}
                  >
                    {!isOnline ? (
                      <>
                        <CloudOff className="w-3.5 h-3.5" />
                        Offline — Edits Queued for Cloud Sync
                      </>
                    ) : !emailVerified ? (
                      <>
                        <Cloud className="w-3.5 h-3.5" />
                        Verify Email to Enable Cloud Sync
                      </>
                    ) : hasPendingCloudWrites ? (
                      <>
                        <Cloud className="w-3.5 h-3.5" />
                        Syncing to Cloud Firestore…
                      </>
                    ) : (
                      <>
                        <Cloud className="w-3.5 h-3.5" />
                        Cloud Firestore Synced{offlineCacheEnabled ? ' • Offline Ready' : ''}
                      </>
                    )}
                  </span>
                </div>
              </div>

              <AccountProfilePanel onDisplayNameSaved={onChangeUserName} />
            </>
          ) : (
            <p className="text-xs sm:text-sm text-[#D4C8B4]">
              You are currently browsing in Guest Mode. Sign in or create an account with Email &amp; Password, Google, or Apple to save private characters, host campaigns as Dungeon Master, sync across devices with offline caching, and join live multiplayer tables.
            </p>
          )}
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
        </div>
      </section>

      {/* Install App & Offline IndexedDB Vault Card */}
      <section
        id="options-pwa-offline"
        data-testid="options-pwa-offline-card"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="violet" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/70 shadow-[0_0_16px_rgba(147,91,212,0.35)] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4 text-[#E4D2FA]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
                Install App &amp; Offline Vault
              </h2>
              <p className="text-xs text-[#B5A996]">
                Install MythosForge as a standalone app on PC, Android, or iOS with Service Worker + IndexedDB offline caching.
              </p>
            </div>
          </div>

          <PWAInstallButton variant="card" />
        </div>
        <div className="px-4 sm:px-5 py-3.5 space-y-3 text-xs sm:text-sm text-[#DFD3BF]">
          <div className="flex flex-wrap items-center gap-2">
            <span
              data-testid="offline-vault-connectivity-badge"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${
                isOnline
                  ? 'bg-[#12261F] border-[#10B981]/55 text-[#A7F3D0]'
                  : 'bg-[#2B150E] border-[#E85B24]/70 text-[#FDE0C8]'
              }`}
            >
              {isOnline ? (
                <Cloud className="w-3.5 h-3.5" />
              ) : (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              {isOnline
                ? isSyncingOfflineQueue
                  ? 'Syncing Queued Edits…'
                  : 'Online · Auto-Sync Active'
                : 'Offline Mode · Queueing Edits'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1530] border border-[#8B5CF6]/55 text-[11px] font-semibold text-[#D8C4FF]">
              <HardDrive className="w-3.5 h-3.5" />
              {offlineVaultSummary?.storageBackend === 'indexeddb'
                ? 'IndexedDB Offline Vault Active'
                : 'Local Offline Cache Active'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1F1C26] border border-[#3B3446] text-[11px] font-mono-tabular text-[#E8D9BE]">
              {offlineVaultSummary?.charactersCount ?? characters.length} Characters ·{' '}
              {offlineVaultSummary?.mapsCount ?? savedMaps.length} Maps ·{' '}
              {offlineVaultSummary?.customSheetsCount ?? 0} Custom Sheets
            </span>
            {offlineVaultSummary && offlineVaultSummary.pendingMutationsCount > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2E2110] border border-[#D99A32]/70 text-[11px] font-semibold text-[#FCE4A6]">
                {offlineVaultSummary.pendingMutationsCount} queued offline edits
              </span>
            )}
            {unresolvedConflictsCount > 0 && (
              <button
                type="button"
                onClick={onOpenConflicts}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3A1E0F] border border-[#F59E0B]/80 text-[11px] font-bold text-[#FEF3C7] hover:bg-[#4A2612] cursor-pointer"
              >
                {unresolvedConflictsCount} sync{' '}
                {unresolvedConflictsCount === 1 ? 'conflict' : 'conflicts'} — Review
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#16131E] border border-[#2D283A] px-3 py-2 text-xs">
            <div className="text-[#C8BFA9]">
              <span className="font-semibold text-[#E8B95C]">Campaign Auto-Save:</span>{' '}
              Saves automatically every 30 minutes while open and immediately when the GM closes the campaign.
              {lastCampaignAutoSaveAt && (
                <span className="ml-1.5 text-[#9E9281]">
                  (Last saved {new Date(lastCampaignAutoSaveAt).toLocaleTimeString()})
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {isOnline &&
                offlineVaultSummary &&
                offlineVaultSummary.pendingMutationsCount > 0 &&
                onSyncOfflineNow && (
                  <button
                    type="button"
                    disabled={isSyncingOfflineQueue}
                    onClick={onSyncOfflineNow}
                    className="px-2.5 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-[11px] font-bold cursor-pointer disabled:opacity-50"
                  >
                    {isSyncingOfflineQueue ? 'Syncing…' : 'Sync Queue Now'}
                  </button>
                )}
              {isSignedIn && onSaveCampaignNow && (
                <button
                  type="button"
                  onClick={onSaveCampaignNow}
                  className="px-2.5 py-1 rounded bg-[#242129] border border-[#D99A32]/50 hover:border-[#E8B95C] text-[#F8E3B5] text-[11px] font-semibold cursor-pointer"
                >
                  Save Campaign Now
                </button>
              )}
            </div>
          </div>

          <div
            data-testid="pwa-version-update-row"
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#16131E] border border-[#2D283A] px-3 py-2 text-xs"
          >
            <div className="text-[#C8BFA9]">
              <span className="font-semibold text-[#D8C4FF]">
                PWA Shell{pwaAppVersion ? ` v${pwaAppVersion}` : ''}:
              </span>{' '}
              {pwaNeedRefresh
                ? 'A newer MythosForge build is downloaded and ready to activate.'
                : pwaUpdateStatusNote ||
                  (pwaSwRegistered
                    ? 'Service Worker active · Authenticated API responses excluded from cache.'
                    : 'Progressive Web App cache ready for standalone install.')}
            </div>
            <div className="flex items-center gap-2">
              {pwaNeedRefresh && onApplyPwaUpdate ? (
                <button
                  type="button"
                  data-testid="options-apply-pwa-update-btn"
                  onClick={onApplyPwaUpdate}
                  className="px-2.5 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-[11px] font-bold cursor-pointer"
                >
                  Update &amp; Reload
                </button>
              ) : (
                onCheckForPwaUpdate && (
                  <button
                    type="button"
                    data-testid="options-check-pwa-update-btn"
                    disabled={pwaCheckingForUpdate || !isOnline}
                    onClick={onCheckForPwaUpdate}
                    className="px-2.5 py-1 rounded bg-[#242129] border border-[#8B5CF6]/55 hover:border-[#B587EC] text-[#E4D2FA] text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                  >
                    {pwaCheckingForUpdate ? 'Checking…' : 'Check for Updates'}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-0.5">
            {(['offline-read-write', 'offline-read-only', 'online-only'] as const).map(
              (tier) => {
                const items = OFFLINE_DATA_CAPABILITIES.filter(
                  (cap) => cap.tier === tier
                );
                const heading =
                  tier === 'offline-read-write'
                    ? 'Offline Read & Queued Edit'
                    : tier === 'offline-read-only'
                      ? 'Offline Read-Only'
                      : 'Online-Only (Authoritative)';
                const badgeClass =
                  tier === 'offline-read-write'
                    ? 'text-[#A7F3D0]'
                    : tier === 'offline-read-only'
                      ? 'text-[#FCE4A6]'
                      : 'text-[#D8C4FF]';
                return (
                  <div
                    key={tier}
                    className="rounded-lg bg-[#16131E] border border-[#2D283A] p-2.5 space-y-1"
                  >
                    <div className={`text-[11px] font-bold uppercase tracking-wider ${badgeClass}`}>
                      {heading}
                    </div>
                    <ul className="space-y-1 text-[11px] text-[#B5A996]">
                      {items.map((item) => (
                        <li key={item.id}>• {item.label}</li>
                      ))}
                    </ul>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* Custom Character Sheet Launcher Card */}
      <section
        id="options-custom-sheet"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="gold" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 shadow-[0_0_16px_rgba(217,154,50,0.32)] flex items-center justify-center shrink-0">
              <LayoutGrid className="w-4 h-4 text-[#FCE4A6]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
                Custom Character Sheet
              </h2>
              <p className="text-xs text-[#B5A996]">
                Open the dedicated printable sheet window to arrange widget blocks (4×1, 4×2, 2×4, etc.) and drag corners to resize.
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="open-custom-character-sheet-btn"
            onClick={() => onOpenCustomSheetWindow()}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            Open Custom Character Sheet
          </button>
        </div>
        <div className="px-4 sm:px-5 py-3.5 space-y-3.5 text-xs sm:text-sm text-[#DFD3BF]">
          <p>
            Add, snap, freely resize, and organize blocks &amp; sub-blocks directly on a live printable sheet preview, then save, export JSON, or print.
          </p>

          {/* Your Custom Sheets Library */}
          <div
            data-testid="options-your-custom-sheets"
            className="rounded-xl bg-[#16131E] border border-[#2D283A] p-3.5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E8B95C]" />
                <h3 className="font-display text-sm font-bold text-[#F6EEE0]">
                  Your Custom Sheets
                </h3>
                <span className="font-mono-tabular text-[11px] px-1.5 py-0.5 rounded bg-[#242030] border border-[#3B3446] text-[#E8B95C]">
                  {customSheets.length}
                </span>
              </div>
              <button
                type="button"
                data-testid="options-new-custom-sheet-btn"
                onClick={handleCreateCustomSheetFromOptions}
                className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#D99A32]/60 bg-[#2A1F10] hover:bg-[#3A2B15] text-[#FCE4A6] text-xs font-semibold transition-colors cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                New Sheet
              </button>
            </div>

            {customSheetsNotice && (
              <div
                role="status"
                className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-700/70 text-xs text-emerald-200"
              >
                {customSheetsNotice}
              </div>
            )}

            {customSheets.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#3B3446] bg-[#121018] px-4 py-4 text-center space-y-2">
                <p className="text-xs text-[#B5A996]">
                  No custom sheets saved yet. Create a custom sheet to build your personalized printable layout.
                </p>
                <button
                  type="button"
                  onClick={handleCreateCustomSheetFromOptions}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold cursor-pointer"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  Create First Custom Sheet
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {customSheets.map((sheet) => (
                  <div
                    key={sheet.id}
                    data-testid={`options-custom-sheet-card-${sheet.id}`}
                    className="rounded-lg border border-[#322C3F] bg-[#1C1826] px-3 py-2.5 flex items-center justify-between gap-2.5 hover:border-[#D99A32]/55 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#F6EEE0] truncate">
                        {sheet.name}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#A99E8D]">
                        <span className="font-semibold text-[#E8B95C]">
                          {SYSTEM_SHORT_LABELS[sheet.system]}
                        </span>
                        {sheet.characterClass && (
                          <>
                            <span>·</span>
                            <span className="truncate">{sheet.characterClass}</span>
                          </>
                        )}
                        <span>·</span>
                        <span className="font-mono-tabular">
                          {sheet.blocks.length}{' '}
                          {sheet.blocks.length === 1 ? 'block' : 'blocks'}
                        </span>
                        {sheet.updatedAt && (
                          <>
                            <span>·</span>
                            <span className="font-mono-tabular">{sheet.updatedAt}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-testid={`options-open-sheet-${sheet.id}`}
                        onClick={() => onOpenCustomSheetWindow(sheet.id)}
                        className="min-h-[32px] px-2.5 py-1 rounded-md bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold cursor-pointer"
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        title={`Duplicate ${sheet.name}`}
                        aria-label={`Duplicate ${sheet.name}`}
                        onClick={() => handleDuplicateCustomSheetFromOptions(sheet)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#3B3446] bg-[#242030] text-[#D4C8B4] hover:text-white hover:border-[#D99A32]/60 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {customSheets.length > 1 && (
                        <button
                          type="button"
                          title={`Delete ${sheet.name}`}
                          aria-label={`Delete ${sheet.name}`}
                          onClick={() => handleDeleteCustomSheetFromOptions(sheet)}
                          className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#3B3446] bg-[#242030] text-rose-400 hover:bg-rose-950/50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Join Campaign Card */}
      <section
        id="options-join-campaign"
        className="mf-card rounded-xl overflow-hidden scroll-mt-20"
      >
        <GildedCorners tone="violet" size="sm" />
        <div className="tt-block-header px-4 sm:px-5 py-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/70 shadow-[0_0_16px_rgba(147,91,212,0.38)] flex items-center justify-center shrink-0">
            <Link2 className="w-4 h-4 text-[#E4D2FA]" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#F6EEE0]">
              Join Campaign
            </h2>
            <p className="text-xs text-[#B5A996]">
              Enter the shareable campaign link or invite code provided by your Dungeon Master.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitJoin} className="p-4 sm:p-5 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#D4C8B4]">
              Shareable Campaign Join Link or Invite Code
            </span>
            <input
              type="text"
              required
              aria-label="Shareable Campaign Join Link"
              value={joinLinkInput}
              onChange={(e) => setJoinLinkInput(e.target.value)}
              placeholder="Paste link (e.g. https://.../?join=VAELOR-5524) or code (VAELOR-5524)"
              className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] font-mono-tabular text-xs sm:text-sm text-[#F1E8D8]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#D4C8B4]">
                Your Player Name
              </span>
              <input
                type="text"
                value={userName}
                onChange={(e) => onChangeUserName(e.target.value)}
                placeholder="Player handle"
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#D4C8B4]">
                Character Joining the Party
              </span>
              <select
                aria-label="Character Joining Campaign"
                value={selectedCharId}
                onChange={(e) => setSelectedCharId(e.target.value)}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]"
              >
                {characters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({SYSTEM_SHORT_LABELS[c.system]} · Lvl {c.level})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {joinError && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs sm:text-sm text-[#FDB896]"
            >
              {joinError}
            </div>
          )}

          {joinedBanner && (
            <div
              role="status"
              className="px-4 py-3 rounded-lg bg-[#1A2820] border border-emerald-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-200">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  Joined <strong>{joinedBanner.name}</strong> (
                  {SYSTEM_SHORT_LABELS[joinedBanner.system]} · DM:{' '}
                  {joinedBanner.dmName}).
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEnterJoinedCampaign(joinedBanner)}
                className="min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0"
              >
                <Swords className="w-3.5 h-3.5" />
                Enter Campaign Table
              </button>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={joining}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold disabled:opacity-50 transition-all"
            >
              <UserCheck className="w-4 h-4" />
              {joining ? 'Joining Campaign...' : 'Join Campaign'}
            </button>
          </div>
        </form>
      </section>

      {/* Joined Campaigns List */}
      <section className="bg-[#242129] border border-[#363140] rounded-xl overflow-hidden">
        <div className="bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#F1E8D8]">
            Your Joined Campaigns
          </h2>
          <span className="font-mono-tabular text-xs text-[#E8B95C]">
            {joinedCampaigns.length}{' '}
            {joinedCampaigns.length === 1 ? 'campaign' : 'campaigns'}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {joinedCampaigns.length === 0 ? (
            <p className="text-sm text-[#A99E8D]">
              You haven&apos;t joined a campaign via shareable link yet. Paste an invite link above to connect to a Dungeon Master&apos;s table.
            </p>
          ) : (
            <div className="divide-y divide-[#363140]">
              {joinedCampaigns.map((camp) => {
                const allowedMaps = savedMaps.filter(
                  (m) => m.campaignId === camp.id && m.visibleToPlayers !== false
                );
                return (
                  <div
                    key={camp.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-[#A99E8D]">
                        <strong className="text-[#E8B95C]">
                          {SYSTEM_SHORT_LABELS[camp.system]}
                        </strong>{' '}
                        · DM: {camp.dmName} ·{' '}
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {camp.players.length} players
                        </span>
                      </div>
                      <div className="font-semibold text-[#F1E8D8] truncate mt-0.5">
                        {camp.name}
                      </div>
                      <p className="text-xs text-[#A99E8D] truncate mt-0.5">
                        {camp.description}
                      </p>
                      <div className="text-[11px] text-[#CEAEF5] mt-1 flex items-center gap-1.5">
                        <Eye className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {allowedMaps.length > 0
                            ? `DM-allowed maps (${allowedMaps.length}): ${allowedMaps
                                .map((m) => m.name)
                                .join(', ')}`
                            : 'Waiting for DM to allow campaign maps'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEnterJoinedCampaign(camp)}
                      className="w-full sm:w-auto min-h-[42px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0 transition-all"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Open Combat Table
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
