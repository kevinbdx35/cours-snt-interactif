import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Nom du dépôt GitHub — à adapter si différent
const REPO_NAME = 'cours-snt-interactif'

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? `/${REPO_NAME}/` : '/',
  server: {
    port: 5173,
    host: true,
    hmr: { overlay: true }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled']
        }
      }
    }
  },
})
