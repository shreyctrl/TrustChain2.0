import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If your repo is "TrustChain", this MUST be '/TrustChain/'
export default defineConfig({
  plugins: [react()],
  base: '/TrustChain/', 
})