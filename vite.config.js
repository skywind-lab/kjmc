import { defineConfig } from 'vite';
import injectHTML from 'vite-plugin-html-inject';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  plugins: [injectHTML()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),

        // дальше добавляем новые страницы вот так

        // about: resolve(__dirname, 'about.html'),
        // cart: resolve(__dirname, 'cart.html'),
      },
    },
  },
});
