import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Base path for GitHub Pages: https://soniindramaulana.github.io/FinalProjectReact_Codedax/
  base: '/FinalProjectReact_Codedax/',
  plugins: [react()],
})
