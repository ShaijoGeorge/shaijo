/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keeps public/ (photos, project images) out of the deployed site.
  // Remove this line when the new portfolio needs those files.
  publicDir: false,
  define: {
    // Stamped at build time, so each deployment restarts the count.
    // Set MAINTENANCE_SINCE (ISO date) in Vercel to keep a fixed start.
    __DEPLOYED_AT__: JSON.stringify(
      process.env.MAINTENANCE_SINCE || new Date().toISOString(),
    ),
  },
})
