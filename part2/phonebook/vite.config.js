import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  appType: 'spa', // <-- just to disable history fallback and get 404s in dev
  // https://stackoverflow.com/questions/69701743/how-can-i-configure-vites-dev-server-to-give-404-errors
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    }
  },
})
