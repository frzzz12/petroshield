import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const safeWatcherPlugin = () => ({
  name: 'safe-watcher-error-handler',
  configureServer(server) {
    server.watcher.on('error', (err) => {
      if (err?.code === 'EBUSY' || err?.code === 'EPERM') {
        server.config.logger.warn(
          `[vite] Skipping locked file watch (${err.code}): ${err.path || 'unknown'}`
        );
        return;
      }
      server.config.logger.error(`[vite] Watcher error: ${err?.message || err}`);
    });
  },
});

export default defineConfig({
  plugins: [react(), safeWatcherPlugin()],
  base: '/',
  server: {
    port: 5173,
    open: false,
    watch: {
      // Binary assets and PDFs in public/ do not need OS file-watch handles
      ignored: [
        /[\\/]public[\\/](assets|docs)([\\/]|$)/,
        '**/public/assets/**',
        '**/public/docs/**',
        '**/dist/**',
      ],
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
