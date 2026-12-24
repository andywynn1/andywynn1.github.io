import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base is "/" because this is a GitHub user site (andywynn1.github.io).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
