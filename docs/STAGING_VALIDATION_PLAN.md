# MythosForge Staging Validation Plan (Priority 6)

> **Target Environment:** `mythosforge-staging` Cloud Run service backed by `mythosforge-staging` Firestore database and `intricate-factor-7drm3.firebasestorage.app` Cloud Storage bucket.
> **Rule:** Every check below must be executed against **staging** and recorded as **PASS** or **FAIL** with evidence (screenshot, response snippet, or revision name) before requesting production deployment approval.

---

## Pre-Flight Checks

| # | Check | Verification Method | Expected Result | Status |
|---|---|---|---|---|
| 0.1 | Single-instance & session affinity | `gcloud run services describe mythosforge-staging --region=us-east5` | `maxScale: "1"`, `sessionAffinity: "true"`, `timeoutSeconds: 3600` | [ ] |
| 0.2 | Persistent GCS backend active | `curl -fsS "$STAGING_URL/api/health"` | `{"ok":true,"status":"ok","pdfStorage":"gcs",...}` | [ ] |
| 0.3 | Security headers active | `curl -I "$STAGING_URL/healthz"` | `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options` present | [ ] |
| 0.4 | Production DB untouched | Confirm `FIREBASE_FIRESTORE_DATABASE_ID=mythosforge-staging` in Cloud Run env | Production DB ID does not appear in staging service config | [ ] |

---

## 1. Two Separate User Accounts & Auth Lifecycle

- **Setup:** Prepare two completely separate, email-verified test accounts:
  - **Account A (DM):** Browser Profile 1 (e.g., Chrome regular window)
  - **Account B (Player):** Browser Profile 2 (e.g., Incognito or separate browser)
- **Steps & Pass Criteria:**
  1. Sign in as Account A via Google Sign-In (and/or Email/Password with verified email). Confirm profile loads and no console/network errors appear.
  2. Sign in as Account B in the second browser profile. Confirm Account B sees an isolated empty/own workspace and **cannot** see Account A's characters, campaigns, homebrew, or uploaded sourcebook PDFs.
  3. Reload both browsers and confirm auth session persists cleanly without redirect loops.
  4. Sign out of Account B, attempt to call `GET $STAGING_URL/api/sourcebooks/pdfs` without an Authorization header, and confirm HTTP `401 Unauthorized`.

---

## 2. Character Creation, Editing & Saving

- **Steps & Pass Criteria:**
  1. As **Account B (Player)**, create a new character (e.g., D&D 5.5e Level 3 Wizard) including ability scores, spells (known count + prepared toggle + spell slots), equipment, and a custom sheet block + sub-block.
  2. Save and hard-refresh the page (`Cmd/Ctrl + Shift + R`). Confirm all character fields, custom sheet sub-blocks, and spell state persist accurately from `mythosforge-staging` Firestore.
  3. Test editing HP, notes, and inventory; confirm save succeeds with zero permission errors.
  4. Verify **Account A** cannot edit or delete Account B's standalone character prior to campaign membership.

---

## 3. Campaign Creation, Progression Rules & Invitations

- **Steps & Pass Criteria:**
  1. As **Account A (DM)**, create a new campaign (test edition selector + Experience Progression: Standard / Milestone for 5e/5.5e, or Slow / Medium / Fast / Milestone for Pathfinder 1e/2e).
  2. Generate a campaign invite code and verify the invite code is displayed to the DM.
  3. As **Account B (Player)**, enter the exact invite code and join the campaign with the character created in Section 2.
  4. Verify Account B appears in the campaign roster on Account A's screen, and Account B sees the campaign in their workspace.
  5. Verify an invalid/random invite code returns a clean error and does **not** expose any other campaign data.

---

## 4. DM vs. Player Permissions (Authorization Boundaries)

- **Steps & Pass Criteria:**
  1. **DM-only surfaces:** Confirm Account A (DM) sees DM tools (DM notes/secrets, Add Item with edition item search, XP award controls, combat Fog of War toggle, Map visibility toggle, On-Deck Monsters).
  2. **Player isolation:** Confirm Account B (Player) does **not** see DM private notes, cannot modify `experienceProgression`, cannot toggle Fog of War, and cannot view `onDeckMonsters`.
  3. **Cross-user Firestore guard:** Using DevTools or test script with Account B's token, confirm Account B cannot write to `/campaigns/{campaignId}/private/dm`, cannot elevate their own role to DM, and cannot overwrite another player's character.
  4. **DM character guard:** Confirm Account A (DM) can update a campaign member's HP/status/XP via DM controls, while Firestore rules block DM deletion of the player's character document.

---

## 5. Item Grants & Experience (XP) Awards

- **Steps & Pass Criteria:**
  1. As **Account A (DM)** in the campaign's Dungeon Master panel, open **Add Item**.
  2. Confirm **Quick Loot Drops** is absent and the category selector (weapons, armor, gear, etc.) + edition-specific standard item searchable dropdown is present.
  3. Grant an edition standard item to Account B's character and verify it appears in Account B's inventory after refresh.
  4. Use the **XP Award** control to award XP (e.g., `+300 XP`) to Account B's character.
  5. Confirm Account B's character XP increments accurately in both Account A's and Account B's views and persists across a full page reload.

---

## 6. Sourcebook PDF Uploads, Downloads & Restart Persistence (GCS)

- **Steps & Pass Criteria:**
  1. As **Account A**, upload a small valid PDF (< 5 MB) to a sourcebook slot (e.g., `dnd5e-phb`). Confirm upload succeeds and opens cleanly in the reader (`GET /api/sourcebooks/dnd5e-phb/pdf`).
  2. Upload a larger valid PDF (> chunk threshold, e.g., 15–30 MB) to a second slot to exercise the **3-step chunked upload** (`init` → `chunk` → `complete`) and verify the long-upload warning displays cleanly.
  3. **Cross-user isolation check:** Sign in as **Account B** and verify Account B does **not** see Account A's private uploaded PDF in `GET /api/sourcebooks/pdfs` and only receives the read-only system reference PDF if requesting `dnd5e-phb`.
  4. **Cloud Run Restart Persistence Check (CRITICAL):**
     - Force a new Cloud Run revision or scale-to-zero cold start (`gcloud run services update mythosforge-staging --region=us-east5 --update-env-vars="RESTART_VERIFY=$(date +%s)"`).
     - After the fresh container starts, reload as **Account A** and download both uploaded PDFs.
     - **Expected:** Both PDFs download intact from `gs://intricate-factor-7drm3.firebasestorage.app/users/{uidA}/sourcebooks/...` (proving zero reliance on ephemeral container disk).
  5. Delete one uploaded PDF as Account A, reload, and verify it is removed from GCS and replaced by the default reference fallback.

---

## 7. Tactical Map Persistence

- **Steps & Pass Criteria:**
  1. As **Account A (DM)**, upload/configure a tactical battle map background (PNG/JPG/WebP), add grid settings, tokens, and Fog of War masks.
  2. Save the map, reload the browser, and confirm background, grid, tokens, and fog state reload intact.
  3. Toggle **Players Can View Map** ON and verify **Account B** sees the revealed portions of the map while hidden fog regions stay concealed.
  4. Toggle **Players Can View Map** OFF and verify Account B's map view hides immediately.

---

## 8. Real-Time WebSocket Combat Sync

- **Steps & Pass Criteria:**
  1. Open the same campaign's Combat / Battle Map room simultaneously as **Account A (DM)** and **Account B (Player)**.
  2. Confirm both clients obtain a single-use WS ticket (`POST /api/combat/ws-ticket`), upgrade cleanly to `wss://<staging-url>/ws/combat`, and display `Connected`.
  3. As DM: advance initiative turn, adjust monster HP, and reveal a fog tile. Verify Account B receives updates within ~500 ms without page reload.
  4. As Player: move Account B's own token. Verify Account A sees the new token position in real time.
  5. Verify Account B attempting a DM-only WebSocket action (e.g., clearing fog or advancing another player's turn) is rejected server-side.

---

## 9. Reconnection & Offline Sync Reliability

- **Steps & Pass Criteria:**
  1. With both accounts in a live combat room, disconnect **Account B's** network (DevTools → Network → Offline) for 15–30 seconds.
  2. While Account B is offline:
     - **Account A (DM)** makes 3 sequential combat changes (turn advance + token move + HP change).
     - **Account B** edits a local character note / HP value to queue an offline sync mutation.
  3. Restore **Account B's** network to Online.
  4. **Expected:**
     - Combat WebSocket automatically reconnects with a fresh ticket and replays missed combat events via `sinceSeq` with zero duplicate or dropped events.
     - Account B's queued offline mutation flushes to Firestore cleanly with no unhandled errors, and persists after a hard refresh.

---

## 10. Mobile & PWA Compatibility

- **Steps & Pass Criteria:**
  1. Open `$STAGING_URL` on a real mobile browser (iOS Safari + Android Chrome) or Chrome DevTools responsive mobile viewport (390×844 & 412×915).
  2. Verify navigation, character sheet, custom sheet builder, spell slots/known counts, campaign DM Add Item modal, and tactical map controls are usable with zero horizontal clipping or stuck overlays.
  3. Verify PWA manifest (`/manifest.webmanifest`), icons, and service worker register cleanly over HTTPS with zero console errors.
  4. Verify "Add to Home Screen" / Install prompt works and launched standalone window loads cleanly.
  5. Toggle Airplane Mode / Offline on mobile after initial load and confirm app shell renders cached UI cleanly without a white screen.

---

## Staging Sign-Off Record

| Section | Tester | Date (UTC) | Result (`PASS` / `FAIL`) | Notes / Issue Link |
|---|---|---|---|---|
| 0. Pre-Flight | | | | |
| 1. Two Accounts & Auth | | | | |
| 2. Character Creation & Saving | | | | |
| 3. Campaign & Invitations | | | | |
| 4. DM & Player Permissions | | | | |
| 5. Item Grants & XP Awards | | | | |
| 6. Sourcebook PDFs & Restart Persistence | | | | |
| 7. Tactical Map Persistence | | | | |
| 8. WebSocket Combat Sync | | | | |
| 9. Reconnection & Offline Sync | | | | |
| 10. Mobile & PWA Compatibility | | | | |

**Release Gate Decision:** Production deployment remains **BLOCKED** until all sections above (0–10) AND Priority 1 (GitHub `release/mythosforge-beta-v1` SHA), Priority 2 (`npm run test:rules` 100% pass), and Priority 3 (Production backup + staging DB integrity match) are verified **PASS**.
