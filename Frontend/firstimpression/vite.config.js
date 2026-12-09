import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {
  STATIC_PRERENDER_ROUTES,
  injectRouteSeoIntoHtml,
} from './src/seo/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function seoPrerenderPlugin() {
  let distDir = path.resolve(__dirname, 'dist');

  return {
    name: 'firstimpression-seo-prerender',
    apply: 'build',
    configResolved(config) {
      distDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      const bingVerification =
        process.env.VITE_BING_SITE_VERIFICATION?.trim() || '';

      for (const route of STATIC_PRERENDER_ROUTES) {
        const html = injectRouteSeoIntoHtml(baseHtml, route, {
          bingVerification,
        });
        const outFile =
          route === '/'
            ? indexPath
            : path.join(distDir, `${route.replace(/^\/+/, '')}.html`);
        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, html, 'utf8');
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPrerenderPlugin()],
  server: {
    port: 3000,
    open: true,
  },
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
  },
  define: {
    // Polyfill process.env for backwards compatibility
    'process.env': {},
  },
});
