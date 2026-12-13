import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // In development the browser talks to Vite, which forwards API and media
  // requests to Django. No CORS setup is needed on your machine.
  const backend = env.DEV_BACKEND_URL || 'http://127.0.0.1:8000'

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': backend,
        '/media': backend,
        '/admin': backend,
        '/static': backend,
      },
    },
  }
})
