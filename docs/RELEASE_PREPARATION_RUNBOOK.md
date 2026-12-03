# MythosForge Release Preparation & External Staging Verification Runbook

> **Scope:** External staging verification ONLY.
> Production deployment remains **BLOCKED**. Do **not** deploy to production, change production Firestore rules, switch production traffic, overwrite `main`, modify production data, or enable subscription billing until staging verification passes and explicit production approval is granted.

---

## Priority 1 — GitHub Release Sync (Preserve `main` History)

The AI Studio workspace has no `.git` directory or GitHub credentials. Execute the following on your local workstation against your existing GitHub repository clone.

### 1.1 Sync Exported Workspace Changes onto `release/mythosforge-beta-v1`
```bash
# 1. Start from a clean, up-to-date local main branch (NEVER force-push or overwrite main)
cd /path/to/your/mythosforge-repo
git fetch origin
git checkout main
git pull --ff-only origin main
git status   # Must be clean before branching

# 2. Create the dedicated release branch preserving full original main history
git checkout -b release/mythosforge-beta-v1

# 3. Sync exported AI Studio workspace files into the repo WITHOUT touching .git/ or local secrets
#    (Replace /path/to/exported-workspace with the unzipped/downloaded AI Studio workspace folder)
rsync -av --delete \
  --exclude '.git/' \
  --exclude 'node_modules/' \
  --exclude 'dist/' \
  --exclude '.env' \
  --exclude '.env.local' \
  --exclude '.DS_Store' \
  /path/to/exported-workspace/ ./

# 4. Inspect every changed/added/deleted file before staging
git status
git diff --stat
```

### 1.2 Verify No Secrets or Unintended Deletions, Commit, and Push
```bash
# Confirm no .env files or private keys are staged
git status --short | grep -E '\.env($|\.)|service-account|\.pem$|\.key$' && echo "STOP: secret file detected" || echo "OK: no secret files"

# Stage, commit, and push ONLY the release branch (main remains untouched)
git add -A
git commit -m "chore(release): Step A security hardening, GCS PDF storage, and staging prep"
git push -u origin release/mythosforge-beta-v1
```

### 1.3 Verification Commands (Record Output for Release Gate)
```bash
# Exact branch name (expected: release/mythosforge-beta-v1)
git branch --show-current

# Exact commit SHA (record this SHA for Cloud Run staging build provenance)
git rev-parse HEAD

# Confirm clean working tree (expected: empty output)
git status --porcelain

# Confirm main is untouched and release branch builds directly on top of origin/main
git log --oneline --decorate -n 5
git rev-list --left-right --count origin/main...release/mythosforge-beta-v1
```

---

## Priority 2 — Firestore Security Rules Tests (Java 21+ & Firebase Emulator)

The AI Studio container does not include a Java JDK, so `npm run test:rules` must run on a local machine or CI runner with **Node 22+** and **Java 21+**.

### 2.1 Install Java 21+ & Firebase CLI
- **macOS (Homebrew):**
  ```bash
  brew install openjdk@21
  export PATH="$(brew --prefix openjdk@21)/bin:$PATH"
  java -version
  ```
- **Ubuntu / Debian:**
  ```bash
  sudo apt-get update && sudo apt-get install -y openjdk-21-jdk-headless
  java -version
  ```
- **Windows (winget):**
  ```powershell
  winget install EclipseAdoptium.Temurin.21.JDK
  java -version
  ```
- **Firebase CLI & Dependencies (all platforms):**
  ```bash
  npm ci
  npx firebase-tools --version
  # Pre-download the Firestore emulator JAR once
  npx firebase-tools setup:emulators:firestore
  ```

### 2.2 Run Rules Lint + Live Emulator Security Test Suite
```bash
# 1. Static rules lint (zero errors expected)
npx eslint firestore.rules

# 2. Live Firestore Emulator test suite (runs firestore.rules.test.ts against firestore.rules)
npm run test:rules
```

The test suite (`firestore.rules.test.ts`) executes and reports pass/fail status for each individual test case:
1. Character ownership, unverified-email write blocks, immutable `ownerUid`, and `portraitUrl` `javascript:` XSS blocking.
2. Campaign DM `experiencePoints` and combat-sync updates vs. blocked core sheet fields (`className`, `level`, `abilities`) and blocked deletes.
3. Campaign invite exact-key lookup (`list` blocked), atomic player join, self-assigned DM escalation prevention, `experienceProgression` DM-only updates, and `/private/dm` secret isolation.
4. Combat room tiered permissions (`fog`, `playersCanViewMap`, `dmState/deck` DM-only), PII cross-user isolation (`/users/{uid}/private/account`), shadow field rejection (`isAdmin: true`), unverified bootstrap admin spoof blocking, and blanket collection scraping prevention.

> **Important:** Do **not** run `firebase deploy --only firestore:rules` against the production database during Phase 6C.

---

## Priority 3 — Production Firestore Backup & Staging Restoration

- **Firebase / GCP Project:** `intricate-factor-7drm3`
- **Production Firestore DB (SOURCE ONLY — read-only):** `ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd`
- **Staging Firestore DB (RESTORE TARGET):** `mythosforge-staging`
- **Prerequisite:** Project on Google Cloud Blaze plan and authenticated with `gcloud auth login` + `gcloud auth application-default login`.

### 3.1 Verify Production Database, Enable PITR & Daily Backups (Non-Destructive)
```bash
gcloud config set project intricate-factor-7drm3

# Inspect current production database configuration & PITR status
gcloud firestore databases describe \
  --database=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd

# Enable 7-day Point-in-Time Recovery (PITR) on production DB
gcloud firestore databases update \
  --database=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd \
  --enable-pitr

# Configure daily scheduled backup with 14-day retention
gcloud firestore backups schedules create \
  --database=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd \
  --recurrence=daily \
  --retention=14d

# Verify schedule exists
gcloud firestore backups schedules list \
  --database=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd
```

### 3.2 Export Production Snapshot to Dedicated Backup Bucket
```bash
export BACKUP_BUCKET="gs://mythosforge-backups-intricate-factor-7drm3"
export BACKUP_PREFIX="pre-beta-$(date -u +%Y%m%dT%H%M%SZ)"

# Create private backup bucket once (skip if already created)
gcloud storage buckets create "$BACKUP_BUCKET" \
  --location=us-east5 \
  --uniform-bucket-level-access \
  --public-access-prevention

# Export production database snapshot (read-only on production)
gcloud firestore export "$BACKUP_BUCKET/$BACKUP_PREFIX" \
  --database=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd

# Confirm export metadata object was created
gcloud storage ls "$BACKUP_BUCKET/$BACKUP_PREFIX"
```

### 3.3 Restore ONLY into Separate Staging Database & Verify Integrity
```bash
# Create separate staging database once (NEVER touches production DB)
gcloud firestore databases create \
  --database=mythosforge-staging \
  --location=us-east5 \
  --type=firestore-native

# Restore the production snapshot into mythosforge-staging ONLY
gcloud firestore import "$BACKUP_BUCKET/$BACKUP_PREFIX" \
  --database=mythosforge-staging

# Compare read-only record counts & relationships between production and staging
FIREBASE_PROJECT_ID=intricate-factor-7drm3 \
FIREBASE_FIRESTORE_DATABASE_ID=ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd \
npm run verify:staging-db > /tmp/prod-integrity-baseline.json

FIREBASE_PROJECT_ID=intricate-factor-7drm3 \
FIREBASE_FIRESTORE_DATABASE_ID=mythosforge-staging \
npm run verify:staging-db > /tmp/staging-integrity-report.json

diff -u /tmp/prod-integrity-baseline.json /tmp/staging-integrity-report.json
```

Confirm collection document counts (`users`, `characters`, `campaigns`, `campaignInvites`, `maps`, `combatRooms`, `homebrew`, `encounters`) match between baseline and staging, with zero orphaned owner/campaign references.

---

## Priority 4 — Persistent Cloud Storage (Sourcebook PDFs & Tactical Map Migration)

### 4.1 Sourcebook PDFs — Persistent GCS Backend (Implemented in Workspace)
Sourcebook PDF routes in `server.ts` now use `src/server/pdfStorage.ts` (`GcsPdfStorageAdapter` in production/Cloud Run; `LocalDiskPdfStorageAdapter` in local dev/tests):
- **Object Path:** `users/{uid}/sourcebooks/{bookId}.pdf` inside bucket `intricate-factor-7drm3.firebasestorage.app` (matches `storage.rules`).
- **Ownership & Permissions:** Every upload stores `metadata.ownerUid = uid`, `bookId`, `fileName`, and `uploadedAt`. All list/read/stream/delete operations scope strictly to `users/${uid}/sourcebooks/` and fail closed if `ownerUid !== uid`.
- **Streaming & Ephemeral Disk Safety:** Chunked uploads reassemble into a temporary `.part` file, stream directly into GCS via `pipeline`, and immediately unlink the temporary `.part` file. Zero sourcebook PDFs remain on Cloud Run ephemeral disk.
- **Health Visibility:** `GET /api/health` reports `pdfStorage: "gcs"` on Cloud Run staging.

### 4.2 Grant Staging Service Account Least-Privilege GCS & Firestore IAM
```bash
# Create dedicated staging service account once
gcloud iam service-accounts create mythosforge-staging-sa \
  --display-name="MythosForge Staging Cloud Run SA"

# Grant Firestore access
gcloud projects add-iam-policy-binding intricate-factor-7drm3 \
  --member="serviceAccount:mythosforge-staging-sa@intricate-factor-7drm3.iam.gserviceaccount.com" \
  --role="roles/datastore.user"

# Grant bucket-scoped Cloud Storage object access ONLY to the Firebase Storage bucket
gcloud storage buckets add-iam-policy-binding gs://intricate-factor-7drm3.firebasestorage.app \
  --member="serviceAccount:mythosforge-staging-sa@intricate-factor-7drm3.iam.gserviceaccount.com" \
  --role="roles/storage.objectAdmin"
```

### 4.3 Migrate Existing Local Sourcebook PDFs to GCS (Non-Destructive & Idempotent)
If any legacy user PDFs exist on a local/mounted directory (`users/{uid}/...` with `manifest.json`), dry-run and migrate them without deleting source files:
```bash
# 1. Dry run — lists valid PDFs to upload and skips already-migrated objects
MYTHOSFORGE_PDF_BUCKET=intricate-factor-7drm3.firebasestorage.app \
npm run migrate:pdfs-to-gcs -- --source /path/to/legacy-pdfs

# 2. Execute migration (idempotent: skips existing objects unless --overwrite is passed)
MYTHOSFORGE_PDF_BUCKET=intricate-factor-7drm3.firebasestorage.app \
npm run migrate:pdfs-to-gcs -- --source /path/to/legacy-pdfs --execute
```

### 4.4 Tactical Map Image Migration Plan (Firestore Data URLs → Cloud Storage)
Currently, tactical map backgrounds in `maps/{mapId}` and `combatRooms/{roomId}` can be stored as compressed inline `data:image/...` strings (capped at 450 KB in Firestore to stay under Firestore's 1 MiB document limit). Because `firestore.rules` and `sanitizeBackgroundImageUrl()` already accept both `https://` URLs and legacy `data:image/*` URLs, migration is zero-downtime and backward-compatible:

1. **Storage Path & Security Rules (Already Prepared in `storage.rules`):**
   - Path: `users/{userId}/maps/{mapId}.{ext}` (`image/png`, `image/jpeg`, `image/webp`, or `application/pdf`, max 15 MB).
   - Rules enforce `request.auth != null && request.auth.token.email_verified == true && request.auth.uid == userId`.
   - *(Why owner-scoped? Firebase Storage rules `firestore.get()` only supports the `(default)` Firestore database, not named databases. Shared campaign visibility uses either Firebase Storage download tokens or short-lived server-signed URLs issued only to verified campaign members.)*
2. **Phase A — Dual-Write for New Map Uploads (Next Post-Staging PR):**
   - On map upload in the Battle Map Builder, upload the compressed image blob to `users/{uid}/maps/{mapId}.webp` via Firebase Storage SDK (`uploadBytesResumable`) or an authenticated Express upload route `POST /api/maps/:mapId/background`.
   - Store the resulting `https://` URL plus `backgroundStoragePath: "users/{uid}/maps/{mapId}.webp"` on the `maps/{mapId}` document instead of a base64 `data:` URI.
   - Keep existing `data:image/*` maps fully readable without breaking any active campaign.
3. **Phase B — Idempotent Backfill Script for Existing Data-URL Maps:**
   - Query `maps` and `combatRooms` where `backgroundImageUrl` starts with `data:image/`.
   - Decode the base64 payload, verify magic bytes (`PNG`/`JPEG`/`WEBP`), upload to `users/{ownerUid}/maps/{mapId}.{ext}` with `metadata.ownerUid = ownerUid`, and patch `backgroundImageUrl` + `backgroundStoragePath` in Firestore only after confirming the uploaded GCS object size matches.
   - Run first against `mythosforge-staging` and verify map rendering in a browser before ever running against production.
4. **Phase C — Orphan Cleanup:**
   - When a user deletes a map or replaces its background image, delete the previous `backgroundStoragePath` object (after verifying `ownerUid === uid`) so bucket storage does not accumulate orphaned map assets.

---

## Priority 5 — Cloud Run Single-Instance Staging Deployment (`mythosforge-staging`)

> **WebSocket Routing Note:** Firebase Hosting Cloud Run rewrites do **not** proxy persistent WebSocket (`Upgrade: websocket`) upgrades. Access staging directly via the Cloud Run service URL (Express serves `dist/` with PWA headers, `/api/**`, and `/ws/combat` on one origin).

### 5.1 Build & Deploy `mythosforge-staging` (Production Untouched)
```bash
# Ensure Artifact Registry repo exists once
gcloud artifacts repositories create mythosforge \
  --repository-format=docker \
  --location=us-east5 \
  --description="MythosForge container images" || true

# Build staging image from the verified release/mythosforge-beta-v1 commit
export RELEASE_SHA="$(git rev-parse --short HEAD)"
gcloud builds submit \
  --tag "us-east5-docker.pkg.dev/intricate-factor-7drm3/mythosforge/app:staging-${RELEASE_SHA}"

# Tag as :staging (matching deploy/cloudrun-staging.yaml)
gcloud artifacts docker tags add \
  "us-east5-docker.pkg.dev/intricate-factor-7drm3/mythosforge/app:staging-${RELEASE_SHA}" \
  "us-east5-docker.pkg.dev/intricate-factor-7drm3/mythosforge/app:staging"

# Deploy ONLY the separate mythosforge-staging service (maxScale=1, sessionAffinity=true, 3600s timeout)
gcloud run services replace deploy/cloudrun-staging.yaml \
  --region=us-east5

# Allow unauthenticated HTTPS entry (API & WebSocket routes enforce Firebase ID token auth internally)
gcloud run services add-iam-policy-binding mythosforge-staging \
  --region=us-east5 \
  --member="allUsers" \
  --role="roles/run.invoker"

# Retrieve the exact staging URL and update APP_URL & ALLOWED_ORIGINS
export STAGING_URL="$(gcloud run services describe mythosforge-staging --region=us-east5 --format='value(status.url)')"
echo "STAGING_URL=$STAGING_URL"

gcloud run services update mythosforge-staging \
  --region=us-east5 \
  --update-env-vars="APP_URL=${STAGING_URL},ALLOWED_ORIGINS=${STAGING_URL}"
```

### 5.2 Staging Firebase Auth & Rules Isolation Check
1. Add the hostname from `$STAGING_URL` to **Firebase Console → Authentication → Settings → Authorized domains**.
2. Deploy `firestore.rules` **ONLY** to the `mythosforge-staging` database target (never to `ai-studio-mythosforge-0042d353-48cf-4e67-95f3-5c6634077cdd`).
3. Verify staging runtime health and single-instance configuration:
   ```bash
   curl -fsS "${STAGING_URL}/api/health"
   # Expected: {"ok":true,"status":"ok","pdfStorage":"gcs","timestamp":"..."}

   gcloud run services describe mythosforge-staging \
     --region=us-east5 \
     --format="yaml(spec.template.metadata.annotations,spec.template.spec.timeoutSeconds)"
   # Confirm: autoscaling.knative.dev/maxScale: "1", run.googleapis.com/sessionAffinity: "true", timeoutSeconds: 3600
   ```

---

## Rollback Procedures

- **Cloud Run Staging Rollback:**
  ```bash
  gcloud run services update-traffic mythosforge-staging \
    --region=us-east5 \
    --to-revisions=<PREVIOUS_REVISION_NAME>=100
  ```
- **Firestore Rules Rollback:** Check out the previous release commit's `firestore.rules` from Git and redeploy to the target database only.
- **Firestore Data Rollback:** Restore from `$BACKUP_BUCKET/$BACKUP_PREFIX` or PITR into a verification database first, validate with `npm run verify:staging-db`, and never overwrite production blindly.
