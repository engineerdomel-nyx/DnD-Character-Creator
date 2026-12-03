import React from 'react';
import {
  AlertTriangle,
  CloudUpload,
  Loader2,
  RefreshCw,
  ShieldAlert,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  pendingCount?: number;
  isSyncing?: boolean;
  conflictCount?: number;
  rejectedNotices?: string[];
  onOpenConflicts?: () => void;
  onSyncNow?: () => void;
  onDismissRejected?: () => void;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  pendingCount = 0,
  isSyncing = false,
  conflictCount = 0,
  rejectedNotices = [],
  onOpenConflicts,
  onSyncNow,
  onDismissRejected,
}) => {
  const isOnline = useOnlineStatus();

  const hasVisibleStatus =
    !isOnline ||
    isSyncing ||
    pendingCount > 0 ||
    conflictCount > 0 ||
    rejectedNotices.length > 0;

  if (!hasVisibleStatus) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="pwa-offline-indicator"
      className="no-print fixed bottom-16 lg:bottom-4 right-4 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)] sm:max-w-md"
    >
      {!isOnline && (
        <div className="flex items-center gap-2 rounded-lg bg-[#2B150E] border border-[#E85B24]/75 px-3.5 py-2 text-xs font-semibold text-[#FDE0C8] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#E85B24] animate-pulse shrink-0"
          />
          <WifiOff className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
          <span>
            Offline Mode —{' '}
            {pendingCount > 0
              ? `${pendingCount} ${pendingCount === 1 ? 'edit' : 'edits'} queued in IndexedDB.`
              : 'Cached IndexedDB vault & rules archive active.'}
          </span>
        </div>
      )}

      {isOnline && isSyncing && (
        <div className="flex items-center gap-2 rounded-lg bg-[#1D1530] border border-[#8B5CF6]/70 px-3.5 py-2 text-xs font-semibold text-[#E4D2FA] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
          <Loader2 className="w-3.5 h-3.5 text-[#C084FC] animate-spin shrink-0" />
          <span>
            Synchronizing {pendingCount > 0 ? `${pendingCount} queued ` : ''}
            offline changes…
          </span>
        </div>
      )}

      {isOnline && !isSyncing && pendingCount > 0 && conflictCount === 0 && (
        <div className="flex items-center justify-between gap-2.5 rounded-lg bg-[#2A1F0F] border border-[#D99A32]/70 px-3.5 py-2 text-xs font-semibold text-[#FCE4A6] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-2">
            <CloudUpload className="w-3.5 h-3.5 text-[#E8B95C] shrink-0" />
            <span>
              {pendingCount} queued {pendingCount === 1 ? 'edit' : 'edits'} waiting to sync
            </span>
          </div>
          {onSyncNow && (
            <button
              type="button"
              onClick={onSyncNow}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-[11px] font-bold transition-colors cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              Sync Now
            </button>
          )}
        </div>
      )}

      {conflictCount > 0 && (
        <div className="flex items-center justify-between gap-2.5 rounded-lg bg-[#331B0E] border border-[#F59E0B]/85 px-3.5 py-2 text-xs font-semibold text-[#FEF3C7] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
            <span>
              {conflictCount} sync {conflictCount === 1 ? 'conflict' : 'conflicts'} need review
            </span>
          </div>
          {onOpenConflicts && (
            <button
              type="button"
              data-testid="open-sync-conflicts-btn"
              onClick={onOpenConflicts}
              className="px-2.5 py-1 rounded bg-[#F59E0B] hover:bg-[#FBBF24] text-[#111014] text-[11px] font-bold transition-colors cursor-pointer shrink-0"
            >
              Review
            </button>
          )}
        </div>
      )}

      {rejectedNotices.length > 0 && (
        <div className="flex items-start justify-between gap-2 rounded-lg bg-[#2C1219] border border-[#F43F5E]/70 px-3.5 py-2 text-xs font-medium text-[#FFE4E6] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
          <div className="flex items-start gap-2 min-w-0">
            <ShieldAlert className="w-3.5 h-3.5 text-[#FB7185] shrink-0 mt-0.5" />
            <span className="break-words">{rejectedNotices[0]}</span>
          </div>
          {onDismissRejected && (
            <button
              type="button"
              aria-label="Dismiss rejected sync warning"
              onClick={onDismissRejected}
              className="p-0.5 rounded hover:bg-[#4A1C28] shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
