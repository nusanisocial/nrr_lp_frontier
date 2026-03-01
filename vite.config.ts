import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          // Keep images at root level (same directory as index.html)
          // This matches your server structure where images are uploaded alongside index.html
          if (assetInfo.name && /\.(png|jpe?g|webp|svg|gif)$/i.test(assetInfo.name)) {
            return '[name][extname]';
          }
          // Keep JS/CSS in assets folder
          return 'assets/[name]-[hash][extname]';
        }
      }
    }
  }
});
