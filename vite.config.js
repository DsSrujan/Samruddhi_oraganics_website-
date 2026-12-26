import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['probe-rekindle-krypton.ngrok-free.dev'],
  },
  preview: {
    allowedHosts: ['probe-rekindle-krypton.ngrok-free.dev'],
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
