import { defineConfig } from '@vite-pwa/assets-generator/config';

// Icons mit transparenten Ecken (Manifest "any") und Favicon aus public/logo.svg
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    transparent: {
      sizes: [64, 192, 512],
      favicons: [[48, 'favicon.ico']],
      padding: 0,
    },
    maskable: { sizes: [] },
    apple: { sizes: [] },
  },
  images: ['public/logo.svg'],
});
