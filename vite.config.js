import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// The address is built into the site, so a wrong one would only be noticed after release.
function checkServerAddress(address) {
  const help = 'Set it to the server address without /api/v1, for example https://api.example.com, then build again.'
  if (!address) throw new Error(`VITE_API_BASE_URL is not set. ${help}`)
  if (!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)(:|\/|$))/.test(address)) {
    throw new Error(`VITE_API_BASE_URL must start with https://. ${help}`)
  }
  if (/\/api(\/|$)/.test(address)) throw new Error(`VITE_API_BASE_URL must be written without /api/v1. ${help}`)
}

export default defineConfig(async ({ command, mode }) => {
  // `npm run check` only proves that the site builds. It has no server address and is never released.
  if (command === 'build' && mode !== 'check') {
    checkServerAddress(loadEnv(mode, process.cwd(), 'VITE_').VITE_API_BASE_URL?.trim())
  }
  return { plugins: [react()] }
})
