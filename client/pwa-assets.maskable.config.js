import { defineConfig } from '@vite-pwa/assets-generator/config';

// Randlose Icons aus public/logo-maskable.svg:
// maskable-icon-512x512.png (Android) und apple-touch-icon-180x180.png (iOS rundet selbst ab)
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    transparent: { sizes: [], favicons: [] },
    maskable: { sizes: [512], padding: 0 },
    apple: { sizes: [180], padding: 0 },
  },
  images: ['public/logo-maskable.svg'],
});
