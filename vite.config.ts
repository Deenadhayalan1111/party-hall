/* eslint-disable */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  // ─── Development Server ───────────────────────────────────────────────────
  server: {
    port: 5173,
    open: true,
  },

  // ─── Build Optimisation ───────────────────────────────────────────────────
  build: {
    // Target modern browsers for smaller bundle
    target: 'es2020',

    // Raise chunk size warning threshold
    chunkSizeWarningLimit: 600,

    // Minification
    minify: 'esbuild',

    // CSS code splitting for better caching
    cssCodeSplit: true,

    // Source maps disabled in production
    sourcemap: false,

    rollupOptions: {
      output: {
        // Manual chunk splitting for optimal caching
        manualChunks(id: string) {
          // Core React dependencies
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('react-router-dom')
          ) {
            return 'react-vendor'
          }
          // Animation libraries
          if (id.includes('framer-motion') || id.includes('gsap')) {
            return 'animation-vendor'
          }
          // UI component libraries
          if (id.includes('swiper') || id.includes('lucide-react')) {
            return 'ui-vendor'
          }
          // Form libraries
          if (id.includes('react-hook-form') || id.includes('zod') || id.includes('@hookform')) {
            return 'form-vendor'
          }
        },

        // Asset naming for long-term caching
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') ?? []
          const ext = info[info.length - 1]
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico|webp)$/i.test(assetInfo.name ?? '')) {
            return `assets/images/[name]-[hash][extname]`
          }
          if (ext === 'css') {
            return `assets/css/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
  },

  // ─── Preview Server ───────────────────────────────────────────────────────
  preview: {
    port: 4173,
  },
})
