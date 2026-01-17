// lib/supabase.ts - Supabase client for Vite
// Vite uses import.meta.env instead of process.env
// All env vars must be prefixed with VITE_

import { createClient } from '@supabase/supabase-js';
import type { Database } from './supabase-types';

// Create a single Supabase client for interacting with your database
export const supabase = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL || '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

// Helper to check if Supabase is configured
export function isSupabaseConfigured(): boolean {
  return !!(
    import.meta.env.VITE_SUPABASE_URL &&
    import.meta.env.VITE_SUPABASE_ANON_KEY
  );
}
