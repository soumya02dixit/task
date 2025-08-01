import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import MainNav from '@/components/MainNav';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Eventify - Discover Amazing Events',
  description: 'Find and join exciting events tailored just for you. From free workshops to exclusive VIP experiences.',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9FAFB' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
};

// List of public routes that don't require authentication
const publicRoutes = [
  "/sign-in/[[...sign-in]]",
  "/sign-up",
  "/"
];

function Auth({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SignedIn>
        {children}
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn redirectUrl="/" />
      </SignedOut>
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route.replace(/\*$/, ''))
  );

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}>
        <ClerkProvider
          appearance={{
            baseTheme: dark,
            variables: {
              colorPrimary: '#7C3AED',
              colorText: '#F3F4F6',
              colorBackground: '#111827',
              colorInputBackground: '#1F2937',
              colorInputText: '#F9FAFB',
            },
            layout: {
              socialButtonsPlacement: 'bottom',
              socialButtonsVariant: 'iconButton',
              termsPageUrl: '/terms',
              privacyPageUrl: '/privacy',
            } as const, // Using 'as const' to ensure type safety
            elements: {
              formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-sm normal-case',
              card: 'bg-gray-900',
              headerTitle: 'text-white',
              headerSubtitle: 'text-gray-300',
              socialButtonsBlockButton: 'border-gray-700 hover:bg-gray-800',
              socialButtonsBlockButtonText: 'text-white',
              dividerLine: 'bg-gray-700',
              dividerText: 'text-gray-400',
              formFieldLabel: 'text-gray-300',
              formFieldInput: 'bg-gray-800 border-gray-700 text-white focus:ring-2 focus:ring-indigo-500',
              footerActionLink: 'text-indigo-400 hover:text-indigo-300',
              footerActionText: 'text-gray-400',
            },
          }}
        >
          <MainNav />
          <main className="flex-1">
            {isPublicRoute ? children : <Auth>{children}</Auth>}
          </main>
          <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4 py-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center mb-4 md:mb-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold mr-2">
                    E
                  </div>
                  <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Eventify
                  </span>
                </div>
                <div className="flex space-x-6">
                  <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                    Privacy
                  </a>
                  <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                    Terms
                  </a>
                  <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                    Contact
                  </a>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Eventify. All rights reserved.
              </div>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
