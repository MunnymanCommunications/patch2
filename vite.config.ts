import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite exposes env vars prefixed with VITE_ on `import.meta.env` in client code.
// Example usage:
//   import.meta.env.VITE_API_BASE_URL
//   import.meta.env.VITE_SUPABASE_URL
//   import.meta.env.VITE_SUPABASE_ANON_KEY
// Do not rely on `process.env` in client code with Vite.
export default defineConfig({
  plugins: [react()],
})
