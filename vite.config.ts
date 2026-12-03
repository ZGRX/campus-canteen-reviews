import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // Keep mobile breakpoints readable by older Android browser engines.
    cssTarget: 'chrome90',
  },
})
