import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site from /homework_1_claudeCode/; dev stays on /.
  base: command === 'build' ? '/homework_1_claudeCode/' : '/',
  plugins: [react()],
}))
