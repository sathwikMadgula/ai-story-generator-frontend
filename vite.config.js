import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig((command, mode) => {
  const env = loadEnv(mode, process.cwd(), "")

  console.log(env.VITE_DEBUG)
  console.log(env.VITE_BACKEND_HOST)

  return {
    plugins: [react()],
    server: {
    ...(env.VITE_DEBUG === "true" && {
      proxy: {
        "/api": {
          target: env.VITE_BACKEND_HOST,
          changeOrigin: true,
          secure: false
        }
      }
    }
    )}
  }
})