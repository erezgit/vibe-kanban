/// <reference types="vite/client" />

// Extend ImportMetaEnv with our custom environment variables
interface ImportMetaEnv {
  // Supabase configuration for My Jarvis auth
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
