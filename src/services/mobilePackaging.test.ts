import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { resolveServerBindConfig } from '../../server.ts';
import {
  MOBILE_PLUGIN_REQUIREMENTS_AUDIT,
  MYTHOSFORGE_MOBILE_APP_ID,
  parseMythosForgeDeepLink,
  validateMobileBackendConfig,
} from './mobilePackaging.ts';

test('resolveServerBindConfig prioritizes --port/--host CLI flags and avoids dev PORT=8080 collision', () => {
  // AI Studio passes `--port 3000 --host 0.0.0.0` even when container PORT=8080
  assert.deepEqual(
    resolveServerBindConfig(
      ['--port', '3000', '--host', '0.0.0.0'],
      { PORT: '8080' } as NodeJS.ProcessEnv,
      true
    ),
    { port: 3000, host: '0.0.0.0' }
  );

  // Bare `npm run dev` defaults to 3000 even when parent proxy sets PORT=8080
  assert.deepEqual(
    resolveServerBindConfig([], { PORT: '8080' } as NodeJS.ProcessEnv, true),
    { port: 3000, host: '0.0.0.0' }
  );

  // Production (`npm start` / Cloud Run) honors process.env.PORT
  assert.deepEqual(
    resolveServerBindConfig([], { PORT: '8080' } as NodeJS.ProcessEnv, false),
    { port: 8080, host: '0.0.0.0' }
  );

  // Explicit --port= override works in any mode
  assert.deepEqual(
    resolveServerBindConfig(['--port=4100', '--host=127.0.0.1'], { PORT: '8080' } as NodeJS.ProcessEnv, false),
    { port: 4100, host: '127.0.0.1' }
  );
});

test('parseMythosForgeDeepLink validates custom schemes, universal links, and blocks unsafe URLs or role escalation', () => {
  const joinCustom = parseMythosForgeDeepLink('mythosforge://join/VAELOR-5524?role=GM');
  assert.equal(joinCustom.valid, true);
  assert.equal(joinCustom.tab, 'options');
  assert.equal(joinCustom.joinCode, 'VAELOR-5524');
  assert.equal(joinCustom.forcedRole, 'Player');

  const joinBundle = parseMythosForgeDeepLink('app.mythosforge.ttrpg://join?code=ARCANE-99');
  assert.equal(joinBundle.valid, true);
  assert.equal(joinBundle.joinCode, 'ARCANE-99');

  const joinHttps = parseMythosForgeDeepLink('https://mythosforge.app/?join=IRON-42&role=GM');
  assert.equal(joinHttps.valid, true);
  assert.equal(joinHttps.joinCode, 'IRON-42');
  assert.equal(joinHttps.forcedRole, 'Player');

  const rulesTab = parseMythosForgeDeepLink('mythosforge://tab/rules');
  assert.equal(rulesTab.valid, true);
  assert.equal(rulesTab.tab, 'rules');

  const roomLink = parseMythosForgeDeepLink('mythosforge://room/camp-alpha');
  assert.equal(roomLink.valid, true);
  assert.equal(roomLink.tab, 'dm');
  assert.equal(roomLink.dmSection, 'combat');
  assert.equal(roomLink.roomId, 'camp-alpha');
  assert.equal(roomLink.forcedRole, 'Player');

  // Reject dangerous or invalid schemes and malformed invite codes
  assert.equal(parseMythosForgeDeepLink('javascript:alert(1)').valid, false);
  assert.equal(parseMythosForgeDeepLink('file:///etc/passwd').valid, false);
  assert.equal(parseMythosForgeDeepLink('http://evil.example/?join=ABC123').valid, false);
  assert.equal(parseMythosForgeDeepLink('mythosforge://join/../../etc').valid, false);
  assert.equal(parseMythosForgeDeepLink('mythosforge://join/<script>').valid, false);
});

test('validateMobileBackendConfig requires HTTPS backend for native builds and allows relative paths on web', () => {
  // Web build works with empty same-origin base URL
  assert.equal(validateMobileBackendConfig('', false).valid, true);

  // Native build warns if VITE_API_BASE_URL is omitted
  const missingNative = validateMobileBackendConfig('', true);
  assert.equal(missingNative.valid, false);
  assert.ok(missingNative.warning);

  // Cleartext HTTP non-localhost rejected for production mobile
  assert.equal(
    validateMobileBackendConfig('http://api.mythosforge.app', true).valid,
    false
  );

  // HTTPS backend accepted and derives wss:// origin
  const validHttps = validateMobileBackendConfig('https://api.mythosforge.app/', true);
  assert.equal(validHttps.valid, true);
  assert.equal(validHttps.apiBaseUrl, 'https://api.mythosforge.app');
  assert.equal(validHttps.wsOrigin, 'wss://api.mythosforge.app');
});

test('Android and iOS Capacitor configurations match appId, enforce HTTPS/no-backup, register deep links, and add zero invasive permissions', () => {
  const root = process.cwd();

  const capConfig = JSON.parse(
    fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf-8')
  );
  assert.equal(capConfig.appId, MYTHOSFORGE_MOBILE_APP_ID);
  assert.equal(capConfig.appName, 'MythosForge');
  assert.equal(capConfig.webDir, 'dist');
  assert.equal(capConfig.android.allowMixedContent, false);
  assert.equal(capConfig.android.webContentsDebuggingEnabled, false);

  const androidManifest = fs.readFileSync(
    path.join(root, 'android/app/src/main/AndroidManifest.xml'),
    'utf-8'
  );
  assert.ok(androidManifest.includes('android:allowBackup="false"'));
  assert.ok(androidManifest.includes('android:networkSecurityConfig="@xml/network_security_config"'));
  assert.ok(androidManifest.includes('android:scheme="mythosforge"'));
  assert.ok(!androidManifest.includes('android.permission.CAMERA'));
  assert.ok(!androidManifest.includes('android.permission.RECORD_AUDIO'));
  assert.ok(!androidManifest.includes('android.permission.POST_NOTIFICATIONS'));

  const androidColors = fs.readFileSync(
    path.join(root, 'android/app/src/main/res/values/colors.xml'),
    'utf-8'
  );
  assert.ok(androidColors.includes('#111014'));
  assert.ok(androidColors.includes('#D99A32'));

  const netSec = fs.readFileSync(
    path.join(root, 'android/app/src/main/res/xml/network_security_config.xml'),
    'utf-8'
  );
  assert.ok(netSec.includes('cleartextTrafficPermitted="false"'));

  const iosPlist = fs.readFileSync(
    path.join(root, 'ios/App/App/Info.plist'),
    'utf-8'
  );
  assert.ok(iosPlist.includes('<string>mythosforge</string>'));
  assert.ok(iosPlist.includes('<string>app.mythosforge.ttrpg</string>'));
  assert.ok(iosPlist.includes('<key>UIUserInterfaceStyle</key>'));
  assert.ok(iosPlist.includes('<key>NSAllowsArbitraryLoads</key>'));
  assert.ok(!iosPlist.includes('NSCameraUsageDescription'));
  assert.ok(!iosPlist.includes('NSMicrophoneUsageDescription'));

  // Confirm plugin audit explicitly documents why zero unnecessary plugins were added
  assert.equal(MOBILE_PLUGIN_REQUIREMENTS_AUDIT.length, 5);
  assert.ok(MOBILE_PLUGIN_REQUIREMENTS_AUDIT.every((item) => item.pluginAdded === false));
});
