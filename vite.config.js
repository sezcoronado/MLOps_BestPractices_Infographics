import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Fix para crypto en algunos entornos Node
if (!globalThis.crypto) {
  globalThis.crypto = require('node:crypto').webcrypto;
}

export default defineConfig({
  plugins: [react()],
});