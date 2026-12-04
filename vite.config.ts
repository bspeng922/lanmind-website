/**
 * vite.config.ts — Vite build configuration for Cloudflare Pages static deployment.
 *
 * CALLING SPEC:
 *   Used by `vite` / `vite build` to compile React 19 + Tailwind CSS v4 into `dist/`.
 *   No server runtime required; outputs pure static assets.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
