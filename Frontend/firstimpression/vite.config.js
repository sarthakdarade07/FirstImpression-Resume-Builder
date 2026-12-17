import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig, build as viteBuild } from 'vite';
import react from '@vitejs/plugin-react';
import {
  STATIC_PRERENDER_ROUTES,
  SSR_PRERENDER_ROUTES,
  injectRouteSeoIntoHtml,
} from './src/seo/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHARED_RESOLVE = {
  extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
};

function seoPrerenderPlugin() {
  let distDir = path.resolve(__dirname, 'dist');
  let mode = 'production';
  let isSsrBuild = false;

  return {
    name: 'firstimpression-seo-prerender',
    apply: 'build',
    configResolved(config) {
      distDir = path.resolve(config.root, config.build.outDir);
      mode = config.mode;
      isSsrBuild = Boolean(config.build.ssr);
    },
    async closeBundle() {
      if (isSsrBuild) return;

      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      const ssrTempDir = path.resolve(__dirname, '.prerender-ssr');

      try {
        await viteBuild({
          configFile: false,
          root: __dirname,
          mode,
          logLevel: 'silent',
          plugins: [react()],
          resolve: SHARED_RESOLVE,
          define: {
            'process.env': {},
          },
          build: {
            ssr: path.resolve(__dirname, 'src/entry-server.jsx'),
            outDir: ssrTempDir,
            emptyOutDir: true,
            rollupOptions: {
              output: {
                format: 'es',
                entryFileNames: 'entry-server.mjs',
              },
            },
          },
        });

        const ssrEntryUrl = pathToFileURL(
          path.join(ssrTempDir, 'entry-server.mjs')
        ).href;
        const { renderRoute } = await import(`${ssrEntryUrl}?t=${Date.now()}`);
        const ssrRouteSet = new Set(SSR_PRERENDER_ROUTES);

        for (const route of STATIC_PRERENDER_ROUTES) {
          const appHtml = ssrRouteSet.has(route) ? renderRoute(route) : '';
          const html = injectRouteSeoIntoHtml(baseHtml, route, appHtml);
          const outFile =
            route === '/'
              ? indexPath
              : path.join(distDir, `${route.replace(/^\/+/, '')}.html`);
          fs.mkdirSync(path.dirname(outFile), { recursive: true });
          fs.writeFileSync(outFile, html, 'utf8');
        }
      } finally {
        fs.rmSync(ssrTempDir, { recursive: true, force: true });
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
  resolve: SHARED_RESOLVE,
  define: {
    // Polyfill process.env for backwards compatibility
    'process.env': {},
  },
});
