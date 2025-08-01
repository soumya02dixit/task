'use client';

import { useEffect } from 'react';
import { getClientEnv } from '../../lib/env';

export default function TestPage() {
  useEffect(() => {
    const env = getClientEnv();
    console.log('Test Page - Environment Variables:', {
      supabaseUrl: env.NEXT_PUBLIC_SUPABASE_URL || '❌ Missing',
      supabaseKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Found' : '❌ Missing',
      clerkKey: env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? '✅ Found' : '❌ Missing'
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Test Page</h1>
      <div className="bg-gray-100 p-4 rounded">
        <p>Check your browser's console for environment variable status.</p>
        <p>Look for "Test Page - Environment Variables".</p>
      </div>
    </div>
  );
}
