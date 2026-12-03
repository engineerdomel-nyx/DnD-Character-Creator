import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        includeAssets: [
          'favicon.ico',
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'mythosforge-logo.jpg',
        ],
        manifest: {
          id: '/',
          name: 'MythosForge — Fantasy TTRPG Archive & Command Center',
          short_name: 'MythosForge',
          description:
            'Digital character sheets, custom printable sheet studio, real-time virtual tabletop, campaign command center, and offline rules archive for D&D and Pathfinder.',
          theme_color: '#111014',
          background_color: '#111014',
          display: 'standalone',
          display_override: ['window-controls-overlay', 'standalone'],
          orientation: 'any',
          start_url: '/',
          scope: '/',
          lang: 'en',
          categories: ['games', 'entertainment', 'utilities'],
          shortcuts: [
            {
              name: 'Character Sheet',
              short_name: 'Characters',
              description: 'Open your D&D and Pathfinder character sheets.',
              url: '/?tab=sheet',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Dungeon Master',
              short_name: 'DM Table',
              description: 'Launch live combat table, maps, and campaign prep.',
              url: '/?tab=dm',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Rules Compendium',
              short_name: 'Rules',
              description: 'Browse offline spells, classes, feats, and monsters.',
              url: '/?tab=rules',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
          ],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          cacheId: 'mythosforge-shell',
          cleanupOutdatedCaches: true,
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,webp,svg,woff,woff2}'],
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/ws/,
            /^\/__\/auth\//,
            /^\/__\/firebase\//,
          ],
          runtimeCaching: [
            {
              // Never cache authenticated API endpoints (sourcebook PDFs, combat tickets, auth) in shared SW cache
              urlPattern: /\/api\//i,
              handler: 'NetworkOnly',
            },
            {
              // Never cache Firebase Auth, Firestore, or Cloud Storage API traffic in SW caches
              urlPattern:
                /^https:\/\/(identitytoolkit|securetoken|firestore|firebasestorage|firebaseinstallations|oauth2)\.googleapis\.com\//i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /\/__\/(auth|firebase)\//i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'mythosforge-fonts-css-v2',
                expiration: {
                  maxEntries: 12,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'mythosforge-fonts-files-v2',
                expiration: {
                  maxEntries: 24,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin &&
                /^\/(images|assets)\/.+\.(png|jpg|jpeg|webp|svg|ico)$/i.test(
                  url.pathname
                ),
              handler: 'CacheFirst',
              options: {
                cacheName: 'mythosforge-static-art-v2',
                expiration: {
                  maxEntries: 80,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 1400,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
