import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'serve-static-subpaths-dev',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url) {
              const [pathname, query] = req.url.split('?');
              if (pathname === '/ferramentas' || pathname.startsWith('/ferramentas/')) {
                const accept = req.headers.accept || '';
                const isHtml =
                  accept.includes('text/html') ||
                  pathname === '/ferramentas' ||
                  pathname === '/ferramentas/' ||
                  pathname === '/ferramentas/index.html';

                res.setHeader('Cache-Control', 'no-store');
                res.setHeader('X-Content-Type-Options', 'nosniff');
                res.setHeader('X-Robots-Tag', 'noindex, nofollow');

                if (isHtml) {
                  const htmlPath = path.resolve(__dirname, 'public/ferramentas/index.html');
                  res.statusCode = 403;
                  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
                  res.end(fs.readFileSync(htmlPath, 'utf8'));
                  return;
                }

                res.statusCode = 403;
                res.setHeader('Content-Type', 'application/json; charset=UTF-8');
                res.end(
                  JSON.stringify({
                    ok: false,
                    locked: true,
                    message: 'Acesso bloqueado até a instalação dos arquivos definitivos.',
                  })
                );
                return;
              }
              if (
                pathname === '/kindle' ||
                pathname === '/kindle/' ||
                pathname === '/kindle/a-lei-das-cinzas' ||
                pathname === '/kindle/a-lei-das-cinzas/' ||
                pathname === '/kindle/o-peso-da-fe' ||
                pathname === '/kindle/o-peso-da-fe/'
              ) {
                const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
                req.url = `${normalized}index.html${query ? `?${query}` : ''}`;
              }
            }
            next();
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
