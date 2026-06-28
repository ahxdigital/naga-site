import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Honour a PORT set in the environment (used by the preview tooling);
  // otherwise fall back to Vite's normal default.
  server: {
    port: Number(process.env.PORT) || 5173,
  },
})
