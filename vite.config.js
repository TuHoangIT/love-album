import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  build: {
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer': ['framer-motion'],
          'icons': ['lucide-react']
        }
      }
    }
  },

  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'lucide-react']
  },

  server: {
    hmr: {
      overlay: false
    }
  }
})
