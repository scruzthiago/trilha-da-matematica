import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { teologiaBookPlugin } from './scripts/teologiaBookPlugin.js';

export default defineConfig({
  plugins: [react(), teologiaBookPlugin()],
});
