import { createClient } from '@supabase/supabase-js';
import { getClientEnv } from './env';

// Get environment variables
const env = getClientEnv();

// Log environment variables for debugging
console.log('Supabase Environment:', {
  url: env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Found' : '❌ Missing',
  anonKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Found' : '❌ Missing',
});

// Throw clear error if environment variables are missing
if (!env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error('NEXT_PUBLIC_SUPABASE_URL is not defined in your environment variables');
}

if (!env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY is not defined in your environment variables');
}

export const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
