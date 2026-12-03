import React, { useState } from 'react';
import { CheckCircle2, Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  /**
   * 'header': Compact button mounted in the top bar (returns null when installed or unsupported).
   * 'card': Full button/status row inside Options > App Installation & Offline Vault.
   */
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, isNative, runtimePlatform, install } =
    usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Header button suppresses itself whenever already installed / native or no prompt is ready
  if (variant === 'header') {
    if (isInstalled || isNative) {
      return null;
    }

    if (isInstallable) {
      return (
        <button
          type="button"
          data-testid="pwa-install-header-btn"
          onClick={() => void install()}
          className="min-h-[40px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold shadow-[0_0_12px_rgba(217,154,50,0.3)] transition-all whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Install App</span>
          <span className="sm:hidden">Install</span>
        </button>
      );
    }

    if (isIOS) {
      return (
        <>
          <button
            type="button"
            data-testid="pwa-install-ios-header-btn"
            onClick={() => setShowGuideModal(true)}
            className="min-h-[40px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242129] border border-[#D99A32]/60 hover:bg-[#2F2A37] text-[#F8E3B5] text-xs font-semibold transition-all whitespace-nowrap cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#E8B95C] shrink-0" />
            <span>Install on iOS</span>
          </button>
          {showGuideModal && (
            <InstallGuideDialog
              isIOS={true}
              onClose={() => setShowGuideModal(false)}
            />
          )}
        </>
      );
    }

    return null;
  }

  // Card variant for OptionsView: always provides clear install action or installed status
  if (isInstalled || isNative) {
    return (
      <span
        data-testid="pwa-installed-badge"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-700/70 text-xs font-semibold text-emerald-300 whitespace-nowrap shrink-0"
      >
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        {isNative
          ? `Native ${runtimePlatform === 'ios' ? 'iOS' : 'Android'} App`
          : 'Installed App Mode'}
      </span>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        data-testid="pwa-install-card-btn"
        onClick={() => void install()}
        className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold shadow-[0_0_16px_rgba(217,154,50,0.3)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-4 h-4 shrink-0" />
        Install MythosForge
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        data-testid="pwa-install-guide-btn"
        onClick={() => setShowGuideModal(true)}
        className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#242129] border border-[#D99A32]/60 hover:bg-[#2F2A37] text-[#F8E3B5] text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="w-4 h-4 text-[#E8B95C] shrink-0" />
        {isIOS ? 'Install on iPhone / iPad' : 'How to Install App'}
      </button>
      {showGuideModal && (
        <InstallGuideDialog
          isIOS={isIOS}
          onClose={() => setShowGuideModal(false)}
        />
      )}
    </>
  );
};

const InstallGuideDialog: React.FC<{
  isIOS: boolean;
  onClose: () => void;
}> = ({ isIOS, onClose }) => (
  <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="pwa-install-guide-title"
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    onClick={onClose}
  >
    <div
      className="w-full max-w-md rounded-2xl bg-[#1A1721] border border-[#D99A32]/55 p-6 shadow-2xl text-[#F1E8D8] space-y-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 flex items-center justify-center shrink-0">
            <Share className="w-4 h-4 text-[#FCE4A6]" />
          </div>
          <div>
            <h3
              id="pwa-install-guide-title"
              className="font-display text-base font-bold text-[#F8E3B5]"
            >
              {isIOS ? 'Install on iPhone / iPad' : 'Install MythosForge App'}
            </h3>
            <p className="text-xs text-[#A99E8D]">
              Full-screen standalone mode &amp; offline IndexedDB caching
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close install guide"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#2A2633] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {isIOS ? (
        <ol className="space-y-2.5 text-sm text-[#DFD3BF] list-decimal list-inside">
          <li>
            Tap the <strong className="text-[#F8E3B5]">Share</strong> button in
            Safari&apos;s toolbar.
          </li>
          <li>
            Scroll down and tap{' '}
            <strong className="text-[#F8E3B5]">Add to Home Screen</strong>.
          </li>
          <li>
            Tap <strong className="text-[#F8E3B5]">Add</strong> to launch
            MythosForge in standalone mode with offline support.
          </li>
        </ol>
      ) : (
        <ol className="space-y-2.5 text-sm text-[#DFD3BF] list-decimal list-inside">
          <li>
            In Chrome, Edge, or Brave, click the{' '}
            <strong className="text-[#F8E3B5]">Install MythosForge</strong> icon
            in the browser address bar (or browser menu &rarr;{' '}
            <strong className="text-[#F8E3B5]">Install app</strong>).
          </li>
          <li>
            On Android, tap the browser menu &rarr;{' '}
            <strong className="text-[#F8E3B5]">Add to Home screen</strong> /{' '}
            <strong className="text-[#F8E3B5]">Install app</strong>.
          </li>
          <li>
            Once installed, MythosForge runs full-screen and caches your
            characters, sheets, and rules archive offline.
          </li>
        </ol>
      )}

      <button
        type="button"
        onClick={onClose}
        className="w-full min-h-[42px] rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-colors cursor-pointer"
      >
        Got It
      </button>
    </div>
  </div>
);
