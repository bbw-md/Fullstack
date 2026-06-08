import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Alle Anfragen, die mit /api beginnen, werden an das Backend weitergeleitet.
      // Beispiel: fetch('/api/items') → http://localhost:8080/api/items
      // Vorteil: Kein CORS-Problem beim Entwickeln!
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
