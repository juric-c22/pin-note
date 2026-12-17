import { fileURLToPath, URL } from 'node:url';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import { VitePWA } from 'vite-plugin-pwa';

// Express-Server (../server) für API und hochgeladene Fotos
const API = 'http://localhost:3000';
const proxy = {
  '/api': API,
  '/uploads': API,
};

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  plugins: [
    vue({ template: { transformAssetUrls } }),
    quasar({
      sassVariables: fileURLToPath(new URL('./src/css/quasar.variables.scss', import.meta.url)),
    }),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.ico', 'logo.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        id: '/',
        name: 'PinNote – Notizen mit Ort',
        short_name: 'PinNote',
        description: 'Notizen, die wissen, wo sie hingehören: Notizen mit Ort, Foto und Spracheingabe.',
        lang: 'de',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#007AFF',
        background_color: '#FFFFFF',
        categories: ['productivity', 'utilities'],
        icons: [
          { src: '/pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // "development" lässt Workbox seine Meldungen in der Konsole ausgeben
        // (z. B. "Precaching is responding to: ..."), gut zum Nachvollziehen.
        mode: 'development',
        cleanupOutdatedCaches: true,
        // App-Hülle inkl. Schriften (Inter, Material Icons) für den Offline-Start
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//, /^\/uploads\//],
        runtimeCaching: [
          {
            // Notizliste: zuerst Server, bei Netzausfall die zuletzt geladene Antwort
            urlPattern: ({ url, request }) => request.method === 'GET' && url.pathname.startsWith('/api/notes'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pinnote-api-notes',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 7 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Fotos ändern sich nicht: zuerst Cache
            urlPattern: ({ url, request }) => request.method === 'GET' && url.pathname.startsWith('/uploads/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'pinnote-uploads',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Produktiver Build landet im Server, der ihn unter http://localhost:3000 ausliefert
  build: {
    outDir: '../server/site',
    emptyOutDir: true,
  },
  server: { proxy },
  preview: { proxy },
});
