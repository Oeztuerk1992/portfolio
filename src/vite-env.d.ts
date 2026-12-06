/// <reference types="vite/client" />

/**
 * Values from the .env file.
 * Vite only hands values that start with VITE_ to the browser.
 */
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
