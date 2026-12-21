import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  base: command === 'build' || isPreview ? '/City-Riders/' : '/',
}))
