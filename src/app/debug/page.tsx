'use client';

import { useEffect } from 'react';

export default function DebugPage() {
  useEffect(() => {
    console.log('Environment Variables:', {
      clerkKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? '✅ Present' : '❌ Missing',
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Present' : '❌ Missing',
      nodeEnv: process.env.NODE_ENV || 'development',
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Debug Information</h1>
      <div className="bg-gray-100 p-4 rounded">
        <h2 className="text-lg font-semibold mb-2">Environment Variables:</h2>
        <ul className="space-y-2">
          <li>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? '✅ Present' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Present' : '❌ Missing'}</li>
          <li>NODE_ENV: {process.env.NODE_ENV || 'development'}</li>
        </ul>
      </div>
    </div>
  );
}
