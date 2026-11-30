import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Local development only: serves api/contact.ts at /api/contact so the form works with `npm run dev`
// (reads secrets from .env.local). In production the same file runs as a Vercel serverless function.
function contactApi(mode: string): Plugin {
  return {
    name: 'fyneer-contact-api',
    apply: 'serve',
    configureServer(server) {
      Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
      server.middlewares.use('/api/contact', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const c of req) chunks.push(c as Buffer)
        const mod = await server.ssrLoadModule('/api/contact.ts')
        const raw = Buffer.concat(chunks).toString('utf8')
        const shim = {
          status(code: number) { res.statusCode = code; return shim },
          setHeader(k: string, v: string) { res.setHeader(k, v); return shim },
          json(b: unknown) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(b)) },
          end() { res.end() },
        }
        await mod.default({ method: req.method, headers: req.headers, body: raw, socket: req.socket }, shim)
      })
    },
  }
}

// Static production build: base "/" because the site is served from the root of fyneer.com.
export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react(), tailwindcss(), contactApi(mode)],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
}))
