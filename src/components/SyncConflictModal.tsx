import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitMerge,
  Loader2,
  Shield,
  User,
  X,
} from 'lucide-react';
import type {
  ConflictResolutionChoice,
  OfflineSyncConflict,
} from '../services/offlineDb';

interface SyncConflictModalProps {
  open: boolean;
  conflicts: OfflineSyncConflict[];
  resolvingId?: string | null;
  onResolve: (
    conflict: OfflineSyncConflict,
    choice: ConflictResolutionChoice
  ) => Promise<void> | void;
  onClose: () => void;
}

export const SyncConflictModal: React.FC<SyncConflictModalProps> = ({
  open,
  conflicts,
  resolvingId = null,
  onResolve,
  onClose,
}) => {
  const [selectedChoices, setSelectedChoices] = useState<
    Record<string, ConflictResolutionChoice>
  >({});

  useEffect(() => {
    if (!open) return;
    setSelectedChoices((prev) => {
      const next = { ...prev };
      for (const c of conflicts) {
        if (!next[c.id]) {
          next[c.id] = c.defaultStrategy || 'gm';
        }
      }
      return next;
    });
  }, [open, conflicts]);

  if (!open || conflicts.length === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sync-conflict-modal-title"
      data-testid="sync-conflict-modal"
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-[#1A1722] border border-[#D99A32]/55 shadow-[0_24px_64px_rgba(0,0,0,0.75)] overflow-hidden text-[#F1E8D8]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#342E42] bg-[#211D2B] flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#3A2210] border border-[#E8B95C]/70 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#F8C864]" />
            </div>
            <div className="min-w-0">
              <h2
                id="sync-conflict-modal-title"
                className="font-display text-lg font-bold text-[#F8E3B5]"
              >
                Resolve Sync Conflicts ({conflicts.length})
              </h2>
              <p className="text-xs text-[#BEB29E] mt-0.5">
                Both devices updated the same record while offline. GM updates are
                selected by default, or you can keep both additions or keep your
                offline edit.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close conflict resolution dialog"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#2F2A3B] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conflict list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {conflicts.map((conflict) => {
            const choice =
              selectedChoices[conflict.id] ?? conflict.defaultStrategy ?? 'gm';
            const isBusy = resolvingId === conflict.id;
            const gmLabel = conflict.gmIsRemote
              ? 'GM Update (Default)'
              : 'Your GM Update (Default)';
            const localLabel = conflict.gmIsRemote
              ? 'Keep My Offline Edit'
              : 'Keep Player Remote Edit';

            return (
              <div
                key={conflict.id}
                data-testid={`sync-conflict-card-${conflict.entityId}`}
                className="rounded-xl bg-[#14121B] border border-[#363046] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#F6EEE0]">
                      {conflict.entityLabel}
                    </h3>
                    <p className="text-[11px] text-[#9E9281]">
                      Detected {new Date(conflict.detectedAt).toLocaleTimeString()} ·{' '}
                      {conflict.fieldConflicts.length} conflicting{' '}
                      {conflict.fieldConflicts.length === 1 ? 'field' : 'fields'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2E2110] border border-[#D99A32]/60 text-[11px] font-semibold text-[#FCE4A6]">
                    <Shield className="w-3 h-3" />
                    Default: GM Update
                  </span>
                </div>

                {/* Per-field diff */}
                <div className="space-y-2">
                  {conflict.fieldConflicts.map((fc) => (
                    <div
                      key={fc.field}
                      className="rounded-lg bg-[#1D1A27] border border-[#2F2A3D] p-3 text-xs space-y-1.5"
                    >
                      <div className="font-semibold text-[#E8B95C]">
                        {fc.label}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="rounded bg-[#251E15] border border-[#D99A32]/40 px-2.5 py-2">
                          <div className="text-[10px] uppercase tracking-wider font-bold text-[#E8B95C] mb-0.5">
                            {conflict.gmIsRemote ? 'GM / Cloud Version' : 'Your GM Version'}
                          </div>
                          <div className="text-[#F1E8D8] break-words">
                            {conflict.gmIsRemote ? fc.remoteSummary : fc.localSummary}
                          </div>
                        </div>
                        <div className="rounded bg-[#1E192E] border border-[#8B5CF6]/45 px-2.5 py-2">
                          <div className="text-[10px] uppercase tracking-wider font-bold text-[#C8B2FA] mb-0.5">
                            {conflict.gmIsRemote ? 'Your Offline Edit' : 'Player Cloud Edit'}
                          </div>
                          <div className="text-[#E6DCFA] break-words">
                            {conflict.gmIsRemote ? fc.localSummary : fc.remoteSummary}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resolution radio choices */}
                <div
                  role="radiogroup"
                  aria-label={`Choose resolution for ${conflict.entityLabel}`}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={choice === 'gm'}
                    disabled={isBusy}
                    onClick={() =>
                      setSelectedChoices((prev) => ({
                        ...prev,
                        [conflict.id]: 'gm',
                      }))
                    }
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                      choice === 'gm'
                        ? 'bg-[#2E2110] border-[#E8B95C] text-[#FCE4A6] shadow-[0_0_12px_rgba(217,154,50,0.25)]'
                        : 'bg-[#1C1925] border-[#363046] text-[#C8BFA9] hover:border-[#594F70]'
                    }`}
                  >
                    <Shield className="w-4 h-4 shrink-0 mt-0.5 text-[#E8B95C]" />
                    <div>
                      <div className="font-bold">{gmLabel}</div>
                      <div className="text-[11px] opacity-80">
                        Accept the GM&apos;s version
                      </div>
                    </div>
                  </button>

                  {conflict.canMerge && (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={choice === 'merge'}
                      disabled={isBusy}
                      onClick={() =>
                        setSelectedChoices((prev) => ({
                          ...prev,
                          [conflict.id]: 'merge',
                        }))
                      }
                      className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                        choice === 'merge'
                          ? 'bg-[#1D2824] border-[#34D399] text-[#D1FAE5]'
                          : 'bg-[#1C1925] border-[#363046] text-[#C8BFA9] hover:border-[#594F70]'
                      }`}
                    >
                      <GitMerge className="w-4 h-4 shrink-0 mt-0.5 text-[#34D399]" />
                      <div>
                        <div className="font-bold">Keep Both Additions</div>
                        <div className="text-[11px] opacity-80">
                          Combine GM + Player items
                        </div>
                      </div>
                    </button>
                  )}

                  <button
                    type="button"
                    role="radio"
                    aria-checked={choice === 'local'}
                    disabled={isBusy}
                    onClick={() =>
                      setSelectedChoices((prev) => ({
                        ...prev,
                        [conflict.id]: 'local',
                      }))
                    }
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                      choice === 'local'
                        ? 'bg-[#251A3B] border-[#A78BFA] text-[#E9DDFC]'
                        : 'bg-[#1C1925] border-[#363046] text-[#C8BFA9] hover:border-[#594F70]'
                    }`}
                  >
                    <User className="w-4 h-4 shrink-0 mt-0.5 text-[#A78BFA]" />
                    <div>
                      <div className="font-bold">{localLabel}</div>
                      <div className="text-[11px] opacity-80">
                        Keep offline device changes
                      </div>
                    </div>
                  </button>
                </div>

                {/* Confirm action */}
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    disabled={isBusy}
                    data-testid={`apply-conflict-resolution-${conflict.entityId}`}
                    onClick={() => void onResolve(conflict, choice)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isBusy ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    {isBusy ? 'Applying…' : 'Apply Selection'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
