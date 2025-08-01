'use client';

import { SignIn } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Left side - Illustration */}
        <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 flex flex-col justify-center items-center text-white">
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
            <p className="opacity-90">Sign in to access exclusive events and features</p>
          </div>
          <div className="relative w-full h-64">
            <Image
              src="/login-illustration.svg"
              alt="Login illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
        
        {/* Right side - Sign In Form */}
        <div className="md:w-1/2 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Sign In</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Access your account</p>
          </div>
          
          <div className="space-y-6">
            <SignIn 
              routing="path" 
              path="/sign-in" 
              appearance={{
                elements: {
                  rootBox: 'w-full',
                  card: 'shadow-none w-full',
                  headerTitle: 'text-lg font-semibold text-gray-800 dark:text-white',
                  headerSubtitle: 'text-gray-600 dark:text-gray-300',
                  formFieldLabel: 'text-gray-700 dark:text-gray-200',
                  formFieldInput: 'border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                  footerActionText: 'text-gray-600 dark:text-gray-300',
                  footerActionLink: 'text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300',
                  socialButtonsBlockButton: 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                  socialButtonsBlockButtonText: 'text-gray-700 dark:text-gray-200',
                  formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
                }
              }}
            />
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <a 
                href="/sign-up" 
                className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
