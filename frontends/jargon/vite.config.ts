import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const target = env.API_PROXY_TARGET || 'http://localhost:8080'
  const api: ProxyOptions = { target, changeOrigin: true, headers: { origin: target } }
  return {
    plugins: [react()],
    server: { port: 5149, proxy: { '/api': api } },
    preview: { port: 5149, proxy: { '/api': api } },
  }
})
