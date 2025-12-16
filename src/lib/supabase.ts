import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Provide a safe fallback so the app doesn't crash at runtime if
// environment variables are not present (e.g. on deployments without
// configured VITE_SUPABASE_* values). Components that need Supabase
// should handle a `null` client or empty responses appropriately.
function makeNoopProxy() {
  const noopFn = () => Promise.resolve({ data: null, error: null });
  const handler: ProxyHandler<any> = {
    get: () => proxy,
    apply: () => Promise.resolve({ data: null, error: null }),
  };
  // `proxy` is both callable and returns itself for any property access,
  // allowing `supabase.from(...).select(...).single()` style chains to be
  // called without throwing.
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore - we intentionally return a callable proxy
  const proxy = new Proxy(noopFn, handler);
  return proxy;
}

let _supabase: any = null;

if (supabaseUrl && supabaseAnonKey) {
  _supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Log a friendly warning in the browser console so it's easy to spot
  // missing config without causing a blank page.
  // eslint-disable-next-line no-console
  console.warn('VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set; Supabase client disabled.');
  _supabase = { from: () => makeNoopProxy() };
}

export const supabase = _supabase;
