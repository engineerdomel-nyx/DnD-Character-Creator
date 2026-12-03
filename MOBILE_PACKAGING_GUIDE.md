# MythosForge Native Mobile Packaging Guide (Android & iOS via Capacitor)

This guide documents how to build, sign, test, and submit the packaged **MythosForge** Android and iOS applications using Capacitor while preserving the web application and PWA.

> **Security Note**: No signing keys, keystores, provisioning profiles, `google-services.json`, or `GoogleService-Info.plist` files are invented or committed to this repository. Keep all release signing credentials strictly outside version control.

---

## 1. Application Identity & Configured Defaults

| Setting | Value |
| --- | --- |
| **App Name** | `MythosForge` |
| **Android `applicationId` / iOS Bundle ID** | `app.mythosforge.ttrpg` |
| **Initial Version** | `1.0.0` (`versionCode: 1` / `CURRENT_PROJECT_VERSION: 1`) |
| **Web Bundle Directory** | `dist/` (`npm run build`) |
| **Background / Splash Theme** | `#111014` (Obsidian Dark) · Accent `#D99A32` |
| **Custom Deep-Link Schemes** | `mythosforge://` and `app.mythosforge.ttrpg://` |
| **WebView Origins (CORS-allowed)** | `https://localhost` (Android), `capacitor://localhost` (iOS) |

### Supported Deep Links
- Join campaign invite: `mythosforge://join/<INVITE_CODE>` or `app.mythosforge.ttrpg://join/<INVITE_CODE>`
- Open combat room (Player-scoped; server enforces GM permissions): `mythosforge://room/<ROOM_ID>`
- Jump to workspace: `mythosforge://tab/sheet`, `mythosforge://tab/dm`, `mythosforge://tab/rules`, `mythosforge://tab/options`

---

## 2. Verified Native Plugin & OS Permission Audit

Before adding any Capacitor native plugins, each capability was audited:

- **Camera**: **Not required** (no plugin, no `CAMERA` / `NSCameraUsageDescription`). Character portraits and tactical map backgrounds use the standard OS photo/document chooser (`<input type="file">`), which requires zero camera permissions on Android 13+ and iOS 14+.
- **File Picker & Sourcebook PDF Uploads**: **Handled natively by WebView** (Android Photo Picker / Storage Access Framework and iOS `UIDocumentPickerView`), backed by server-side PDF magic-byte validation and per-UID isolation.
- **Mobile-Safe Storage**: Uses **IndexedDB** (`mythosforge-offline-v1` vault, Cloud Firestore `persistentLocalCache`, and Firebase Auth `indexedDBLocalPersistence` prioritized on native Capacitor builds so iOS `WKWebView` does not evict sessions). Android `android:allowBackup="false"` prevents cloud auto-backup from copying local auth/session data.
- **Push Notifications**: **Deferred intentionally** (no push plugin or `POST_NOTIFICATIONS` permission added until you provide FCM / APNs credentials).

---

## 3. Backend & Firebase Setup (Required Before Building Native Releases)

1. **Backend URL (`VITE_API_BASE_URL`)**:
   - Web/AI Studio deployments keep `VITE_API_BASE_URL=""` (same-origin).
   - Native Android/iOS builds run from `https://localhost` / `capacitor://localhost` and must point to your deployed HTTPS MythosForge backend before syncing:
     ```bash
     VITE_API_BASE_URL="https://<your-deployed-mythosforge-backend>" npm run cap:sync
     ```
2. **CORS Allowlist**:
   - `server.ts` already allows `https://localhost` (Android Capacitor) and `capacitor://localhost` (iOS Capacitor). If you host on a custom production domain, add it to `ALLOWED_ORIGINS`.
3. **Firebase Console (`intricate-factor-7drm3`) — Manual Setup Required**:
   - **Android App**: Register `app.mythosforge.ttrpg`, add your Debug and Play App Signing **SHA-1** and **SHA-256** fingerprints, download `google-services.json`, and place it at `android/app/google-services.json` (do not commit).
   - **iOS App**: Register `app.mythosforge.ttrpg`, download `GoogleService-Info.plist`, and add it to the `App` target in Xcode (do not commit).
   - **Authentication → Authorized Domains**: Ensure your hosted domain and `localhost` are authorized; enable Email/Password, Google Sign-In, and Apple Sign-In.
   - *(Optional for Native OAuth UX)*: In-app WebView OAuth automatically falls back from popup to redirect (`signInWithRedirect`). For native OS Google/Apple sign-in sheets required by Apple App Review when offering third-party social login, add `@capacitor-firebase/authentication` once your Apple Team ID & Google OAuth Client IDs are provisioned.

---

## 4. Android Build, Signing & Google Play Console (Requires Android Studio)

1. **Sync Web Assets**:
   ```bash
   VITE_API_BASE_URL="https://<your-backend-url>" npm run cap:android
   ```
2. **Open in Android Studio**:
   ```bash
   npx cap open android
   ```
3. **Generate Upload Keystore** (run locally on your build machine — never commit `.jks` or passwords):
   ```bash
   keytool -genkey -v -keystore mythosforge-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias mythosforge
   ```
4. **Configure Release Signing**:
   - In Android Studio: **Build → Generate Signed App Bundle / APK → Android App Bundle (`.aab`)**, select your upload keystore, and verify `minifyEnabled` / ProGuard rules before release.
   - Enable **Google Play App Signing** in Google Play Console and copy the Play App Signing SHA-256 fingerprint into Firebase Console (and `/.well-known/assetlinks.json` on your domain if enabling verified HTTPS App Links).
5. **Testing on Android**:
   - Test on Android Emulator + physical device (portrait, landscape, tablet).
   - Test deep links via ADB:
     ```bash
     adb shell am start -W -a android.intent.action.VIEW -d "mythosforge://join/TEST-1234" app.mythosforge.ttrpg
     ```
   - Test airplane mode (Character Sheet + Rules Compendium offline read/edit + reconnect auto-sync).
6. **Google Play Console Submission**:
   - Complete Data Safety form (Firebase Auth email/UID, Cloud Firestore gameplay records, no camera/location/ad tracking).
   - Upload signed `.aab` to Internal Testing → Closed Testing → Production.

---

## 5. iOS Build, Signing & App Store Connect (Requires macOS, Xcode & Apple Developer Account)

1. **Sync Web Assets**:
   ```bash
   VITE_API_BASE_URL="https://<your-backend-url>" npm run cap:ios
   ```
2. **Open in Xcode** (macOS required):
   ```bash
   npx cap open ios
   ```
3. **Signing & Capabilities in Xcode**:
   - Select the `App` target → **Signing & Capabilities** → select your **Apple Developer Team** and enable **Automatically manage signing** (or import your App Store Distribution certificate & provisioning profile).
   - Verify Bundle Identifier is `app.mythosforge.ttrpg`.
   - Add **Sign in with Apple** capability (required by App Store Guideline 4.8 since Google Sign-In is offered).
   - *(Optional for Universal Links)*: Add **Associated Domains** (`applinks:<your-domain>`) and host `/.well-known/apple-app-site-association` on your HTTPS domain.
4. **Testing on iOS**:
   - Run on iPhone and iPad Simulators + physical devices.
   - Test deep links in iOS Simulator:
     ```bash
     xcrun simctl openurl booted "mythosforge://join/TEST-1234"
     ```
   - Verify safe-area insets (notch / Dynamic Island / Home Indicator), pinch-zoom on the tactical map, and offline airplane-mode persistence across app termination/relaunch.
5. **Archive, TestFlight & App Store Connect**:
   - In Xcode: **Product → Archive** → **Distribute App → App Store Connect** to upload to **TestFlight**.
   - In App Store Connect: complete App Privacy disclosures, screenshots (iPhone 6.7", iPad 12.9"), age rating, and submit for App Review.
