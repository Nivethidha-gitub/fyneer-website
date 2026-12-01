import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/products/fyneerflow/',
  plugins: [react()],
  build: {
    target: 'es2020',
    // One deployment: each product site is built into the main site's dist folder.
    outDir: '../../dist/products/fyneerflow',
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: { output: { manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] } } },
  },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
})
