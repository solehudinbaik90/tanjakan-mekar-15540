import { Readable } from 'node:stream';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Saat `npm run dev`, Vite tidak menjalankan folder /api (itu fitur Vercel). Plugin ini memetakan /api/* ke handler yang sama
// (export POST(Request) => Response) agar chat AI bekerja lokal tanpa Vercel CLI.
function devApi(env) {
  return {
    name: 'dev-api',
    configureServer(server) {
      Object.assign(process.env, env);
      server.middlewares.use(async (req, res, next) => {
        const m = req.url?.match(/^\/api\/([\w-]+)/);
        if (!m) return next();
        try {
          const mod = await server.ssrLoadModule(`/api/${m[1]}.js`);
          const handler = mod[req.method];
          if (!handler) { res.statusCode = 405; return res.end('Method Not Allowed'); }
          const chunks = [];
          for await (const c of req) chunks.push(c);
          const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
          const response = await handler(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers: req.headers, body }));
          res.statusCode = response.status;
          response.headers.forEach((v, k) => res.setHeader(k, v));
          if (response.body) Readable.fromWeb(response.body).pipe(res); else res.end();
        } catch (e) {
          console.error('[dev-api]', e);
          res.statusCode = 500;
          res.end('Internal Server Error');
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173, open: true },
  build: {
    // 'assets' dipakai folder public/assets (gambar, dokumen) -> hasil build Vite masuk 'static'
    assetsDir: 'static',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
}));
