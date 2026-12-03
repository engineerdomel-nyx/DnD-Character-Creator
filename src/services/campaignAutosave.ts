import type { CombatRoomState } from '../types/ttrpg';
import {
  saveCampaignCheckpoint,
  writeCrashSafeEmergencyJournal,
  type OfflineCampaignCheckpoint,
  type OfflinePendingMutation,
} from './offlineDb';

/**
 * Default periodic campaign auto-save interval: every 30 minutes once a campaign
 * instance is opened by its Dungeon Master.
 */
export const CAMPAIGN_AUTOSAVE_INTERVAL_MS = 30 * 60 * 1000;

export type CampaignAutoSaveReason =
  | 'interval-30m'
  | 'campaign-close'
  | 'manual'
  | 'crash-guard';

export interface ActiveCampaignInstance {
  scope: string;
  campaignId: string;
  campaignName: string;
  roomId?: string;
  isGm: boolean;
}

export interface CampaignAutoSaveResult {
  saved: boolean;
  syncedToCloud: boolean;
  reason: CampaignAutoSaveReason;
  savedAt: number;
  campaignId: string;
}

export interface CampaignAutoSaveControllerOptions {
  intervalMs?: number;
  getActiveCampaign: () => ActiveCampaignInstance | null;
  getRoomSnapshot: () => CombatRoomState | null;
  getPendingMutations?: () => OfflinePendingMutation[];
  persistToCloud: (
    instance: ActiveCampaignInstance,
    room: CombatRoomState | null,
    reason: CampaignAutoSaveReason
  ) => Promise<boolean>;
  onSaved?: (result: CampaignAutoSaveResult) => void;
  now?: () => number;
}

/**
 * Manages campaign instance auto-save lifecycle:
 * - Saves every 30 minutes automatically while a GM has a campaign instance open.
 * - Immediately auto-saves the moment the GM closes/switches the campaign or hides/closes the tab.
 * - Persists a durable IndexedDB checkpoint + crash-safe emergency journal backup.
 */
export class CampaignAutoSaveController {
  private readonly intervalMs: number;
  private readonly getActiveCampaign: () => ActiveCampaignInstance | null;
  private readonly getRoomSnapshot: () => CombatRoomState | null;
  private readonly getPendingMutations: () => OfflinePendingMutation[];
  private readonly persistToCloud: CampaignAutoSaveControllerOptions['persistToCloud'];
  private readonly onSaved?: (result: CampaignAutoSaveResult) => void;
  private readonly now: () => number;

  private timer: ReturnType<typeof setInterval> | null = null;
  private currentCampaignId: string | null = null;
  private saving = false;
  private lastSavedAt: number | null = null;

  constructor(options: CampaignAutoSaveControllerOptions) {
    this.intervalMs = options.intervalMs ?? CAMPAIGN_AUTOSAVE_INTERVAL_MS;
    this.getActiveCampaign = options.getActiveCampaign;
    this.getRoomSnapshot = options.getRoomSnapshot;
    this.getPendingMutations = options.getPendingMutations ?? (() => []);
    this.persistToCloud = options.persistToCloud;
    this.onSaved = options.onSaved;
    this.now = options.now ?? (() => Date.now());
  }

  /**
   * Starts (or restarts) the 30-minute auto-save timer for an opened campaign instance.
   */
  openCampaignInstance(campaignId: string): void {
    if (this.currentCampaignId === campaignId && this.timer) return;
    this.stopTimer();
    this.currentCampaignId = campaignId;
    if (this.intervalMs > 0) {
      this.timer = setInterval(() => {
        void this.saveNow('interval-30m');
      }, this.intervalMs);
      (this.timer as { unref?: () => void }).unref?.();
    }
  }

  /**
   * Auto-saves progress immediately when the GM closes a campaign instance and stops its timer.
   */
  async closeCampaignInstance(
    overrideInstance?: ActiveCampaignInstance | null
  ): Promise<CampaignAutoSaveResult | null> {
    this.stopTimer();
    this.currentCampaignId = null;
    return this.saveNow('campaign-close', overrideInstance);
  }

  /**
   * Synchronous emergency backup called on `pagehide` / `beforeunload` so no edits
   * are lost during sudden tab termination or browser crash.
   */
  flushEmergencyCrashJournal(): boolean {
    const active = this.getActiveCampaign();
    if (!active) return false;
    const savedAt = this.now();
    const room = this.getRoomSnapshot();
    const checkpoint: OfflineCampaignCheckpoint = {
      id: `cp::${active.scope}::${active.campaignId}`,
      scope: active.scope,
      campaignId: active.campaignId,
      campaignName: active.campaignName,
      roomId: active.roomId,
      savedAt,
      reason: 'crash-guard',
      syncedToCloud: false,
      roomSnapshot: room,
    };
    return writeCrashSafeEmergencyJournal({
      scope: active.scope,
      savedAt,
      pendingMutations: this.getPendingMutations(),
      campaignCheckpoint: checkpoint,
    });
  }

  async saveNow(
    reason: CampaignAutoSaveReason,
    overrideInstance?: ActiveCampaignInstance | null
  ): Promise<CampaignAutoSaveResult | null> {
    const active = overrideInstance ?? this.getActiveCampaign();
    if (!active || !active.isGm) return null;
    if (this.saving && reason === 'interval-30m') return null;

    this.saving = true;
    const savedAt = this.now();
    const room = this.getRoomSnapshot();

    try {
      let syncedToCloud = false;
      try {
        syncedToCloud = await this.persistToCloud(active, room, reason);
      } catch {
        syncedToCloud = false;
      }

      const checkpoint: OfflineCampaignCheckpoint = {
        id: `cp::${active.scope}::${active.campaignId}`,
        scope: active.scope,
        campaignId: active.campaignId,
        campaignName: active.campaignName,
        roomId: active.roomId,
        savedAt,
        reason,
        syncedToCloud,
        roomSnapshot: room,
      };
      await saveCampaignCheckpoint(checkpoint);
      this.lastSavedAt = savedAt;

      const result: CampaignAutoSaveResult = {
        saved: true,
        syncedToCloud,
        reason,
        savedAt,
        campaignId: active.campaignId,
      };
      this.onSaved?.(result);
      return result;
    } finally {
      this.saving = false;
    }
  }

  getLastSavedAt(): number | null {
    return this.lastSavedAt;
  }

  stopTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  dispose(): void {
    this.stopTimer();
    this.currentCampaignId = null;
  }
}
