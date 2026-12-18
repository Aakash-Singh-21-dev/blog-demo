import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')

  // Where the PHP backend lives (defaults match the developer's own setup)
  const target = env.API_TARGET || 'http://blog.com'
  const apiPath = env.API_PATH || '/backend/api'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, apiPath),
        },
      },
    },
  }
})