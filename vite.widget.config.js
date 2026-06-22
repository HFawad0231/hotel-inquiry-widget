import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

// Separate build config that produces a standalone, embeddable
// IIFE bundle (dist/widget.iife.js + dist/widget.css) for embedding
// the inquiry widget via a single <script> tag on any external site.
export default defineConfig({
  plugins: [vue()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/widget-entry.js'),
      name: 'AlnoorInquiryWidget',
      formats: ['iife'],
      fileName: () => 'widget.iife.js'
    },
    rollupOptions: {
      output: {
        assetFileNames: 'widget.[ext]'
      }
    }
  }
});
