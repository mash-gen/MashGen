import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Native fsevents watching is unreliable in this environment, so edits were
    // not triggering rebuilds. Polling guarantees changes are picked up.
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
