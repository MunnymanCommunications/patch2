import { createClient } from '@supabase/supabase-js'

// Ensure these env vars are set at build time via Vite (.env.local/.env.production)
const url = import.meta.env.VITE_SUPABASE_URL
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url) {
  // Helpful runtime hint in development; avoid logging secrets
  console.warn('VITE_SUPABASE_URL is not defined. Did you set it in your Vite env and rebuild?')
}
if (!anon) {
  console.warn('VITE_SUPABASE_ANON_KEY is not defined. Did you set it in your Vite env and rebuild?')
}

export const supabase = createClient(
  url!,
  anon!
)

