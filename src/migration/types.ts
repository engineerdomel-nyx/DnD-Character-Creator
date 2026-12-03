import type {
  Campaign,
  CharacterSheet,
  CombatRoomState,
  HomebrewEntry,
  TacticalMap,
} from '../types/ttrpg.ts';
import type { CustomCharacterSheetTemplate } from '../utils/customSheetBlocks.ts';

export type MigrationEntityType =
  | 'character'
  | 'campaign'
  | 'map'
  | 'combatRoom'
  | 'homebrew'
  | 'customSheet'
  | 'sourcebookPdf';

export interface LegacyPdfManifestEntry {
  bookId: string;
  fileName: string;
  sizeBytes: number;
  uploadedAt?: string;
  ownerUid?: string;
  sourcePath?: string;
}

export interface LegacyCustomSheetRecord extends CustomCharacterSheetTemplate {
  ownerUid?: string;
}

export interface LegacyJsonBundle {
  sourceLabel: string;
  characters: CharacterSheet[];
  campaigns: Campaign[];
  maps: TacticalMap[];
  combatRooms: CombatRoomState[];
  homebrew: HomebrewEntry[];
  customSheets: LegacyCustomSheetRecord[];
  sourcebookPdfs: LegacyPdfManifestEntry[];
}

export type OwnershipResolutionMethod =
  | 'direct_owner_uid'
  | 'direct_dm_uid'
  | 'direct_author_uid'
  | 'inferred_from_campaign_roster'
  | 'inherited_from_campaign_dm'
  | 'directory_uid';

export type UnresolvedReasonCode =
  | 'MISSING_OWNER'
  | 'MISSING_DM_OWNER'
  | 'MISSING_AUTHOR_UID'
  | 'CONFLICTING_OWNER'
  | 'INVALID_OWNER_UID'
  | 'INVALID_RECORD';

export interface UnresolvedRecord {
  entityType: MigrationEntityType;
  recordId: string;
  displayName: string;
  reasonCode: UnresolvedReasonCode;
  reason: string;
  remediation: string;
  originalRecord: Record<string, unknown>;
}

export interface MigrationWarning {
  entityType: MigrationEntityType;
  recordId: string;
  code: string;
  message: string;
}

export interface PlannedDocumentWrite {
  /** Slash-delimited Firestore document path (e.g., `characters/char-1`) */
  docPath: string;
  entityType: MigrationEntityType;
  sourceRecordId: string;
  ownerUid: string;
  resolutionMethod: OwnershipResolutionMethod;
  /** Canonical Firestore payload (without server timestamps) */
  payload: Record<string, unknown>;
  /** Deterministic SHA-256 fingerprint of payload for idempotency & verification */
  contentHash: string;
  /** Optional legacy metadata preserved on the document or audit trail */
  isSubdocument?: boolean;
}

export interface MigrationPlan {
  sourceLabel: string;
  sourceCounts: Record<MigrationEntityType, number>;
  resolvedCounts: Record<MigrationEntityType, number>;
  unresolvedCounts: Record<MigrationEntityType, number>;
  plannedWrites: PlannedDocumentWrite[];
  unresolvedRecords: UnresolvedRecord[];
  warnings: MigrationWarning[];
}

export type ConflictPolicy = 'skip' | 'update';

export interface MigrationTargetStore {
  getDocument(docPath: string): Promise<Record<string, unknown> | null>;
  setDocument(
    docPath: string,
    data: Record<string, unknown>,
    options: { isCreate: boolean }
  ): Promise<void>;
  deleteDocument(docPath: string): Promise<void>;
}

export interface RollbackOperation {
  docPath: string;
  action: 'delete_created' | 'restore_previous';
  previousData?: Record<string, unknown>;
  contentHashAfter: string;
}

export interface RollbackManifest {
  runId: string;
  createdAt: string;
  sourceLabel: string;
  backupDir?: string;
  operations: RollbackOperation[];
}

export interface MigrationFailure {
  docPath: string;
  entityType: MigrationEntityType;
  sourceRecordId: string;
  error: string;
}

export interface EntityMigrationSummary {
  sourceTotal: number;
  resolvedRecords: number;
  unresolvedRecords: number;
  docsPlanned: number;
  docsCreated: number;
  docsUpdated: number;
  docsUnchangedSkipped: number;
  docsConflictSkipped: number;
  docsFailed: number;
}

export interface IntegrityCheckItem {
  name: string;
  passed: boolean;
  details: string;
}

export interface IntegrityValidationResult {
  passed: boolean;
  checkedDocuments: number;
  checks: IntegrityCheckItem[];
}

export interface BackupFileRecord {
  originalPath: string;
  backupPath: string;
  sizeBytes: number;
  sha256: string;
}

export interface BackupManifest {
  runId: string;
  createdAt: string;
  backupDir: string;
  verified: boolean;
  files: BackupFileRecord[];
}

export interface MigrationReport {
  runId: string;
  executedAt: string;
  mode: 'dry-run' | 'apply';
  conflictPolicy: ConflictPolicy;
  sourceLabel: string;
  backup?: BackupManifest;
  totals: {
    sourceRecords: number;
    resolvedRecords: number;
    unresolvedRecords: number;
    docsPlanned: number;
    docsCreated: number;
    docsUpdated: number;
    docsUnchangedSkipped: number;
    docsConflictSkipped: number;
    docsFailed: number;
  };
  byEntity: Record<MigrationEntityType, EntityMigrationSummary>;
  unresolvedRecords: UnresolvedRecord[];
  warnings: MigrationWarning[];
  failures: MigrationFailure[];
  integrity: IntegrityValidationResult;
  rollbackOperationsCount: number;
}

export interface RollbackExecutionResult {
  runId: string;
  rolledBackAt: string;
  deletedCount: number;
  restoredCount: number;
  failed: Array<{ docPath: string; error: string }>;
  verified: boolean;
}
