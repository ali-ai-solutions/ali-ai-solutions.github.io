import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH is injected by the GitHub Actions deploy workflow so the build
// works whether this repo is a <username>.github.io site (base "/") or a
// project repo served at /<repo-name>/. Defaults to "/" for local dev.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
