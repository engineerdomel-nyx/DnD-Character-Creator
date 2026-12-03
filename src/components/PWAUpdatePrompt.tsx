import React from 'react';
import { RefreshCw, Sparkles, X } from 'lucide-react';

interface PWAUpdatePromptProps {
  visible: boolean;
  appVersion: string;
  onApplyUpdate: () => void;
  onDismiss: () => void;
}

/**
 * Non-intrusive bottom-right banner informing the user that a newer MythosForge PWA
 * build has been downloaded and is ready to activate when they choose.
 */
export const PWAUpdatePrompt: React.FC<PWAUpdatePromptProps> = ({
  visible,
  appVersion,
  onApplyUpdate,
  onDismiss,
}) => {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="pwa-update-prompt"
      className="no-print fixed bottom-28 lg:bottom-16 right-4 z-50 w-[calc(100vw-2rem)] sm:w-auto sm:max-w-md rounded-xl bg-[#1A1624] border border-[#D99A32]/75 px-4 py-3 text-xs text-[#F6EEE0] shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 flex items-center justify-center shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4 text-[#FCE4A6]" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <div className="font-display text-sm font-bold text-[#F8E3B5]">
              New MythosForge Update Ready
            </div>
            <p className="text-[11px] text-[#C8BFA9] leading-relaxed mt-0.5">
              A newer offline shell is cached (current v{appVersion}). Refresh when
              convenient — your local IndexedDB vault and queued edits stay safe.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="pwa-apply-update-btn"
              onClick={onApplyUpdate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Update &amp; Reload
            </button>
            <button
              type="button"
              onClick={onDismiss}
              className="px-2.5 py-1.5 rounded-lg bg-[#252130] hover:bg-[#312C40] border border-[#3E374F] text-[#D4C8B4] text-xs font-semibold transition-colors cursor-pointer"
            >
              Later
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label="Dismiss update notification"
          onClick={onDismiss}
          className="p-1 rounded text-[#A99E8D] hover:text-[#F6EEE0] hover:bg-[#2A2636] cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
