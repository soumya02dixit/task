import { clerkMiddleware } from '@clerk/nextjs/server';
 
// This example protects all routes including api/trpc routes
// Please edit this to allow other routes to be public as needed.
export default clerkMiddleware({
  publicRoutes: ['/sign-in(.*)', '/api/webhook(.*)'],
  debug: true // Enable debug mode to see more detailed logs
});
 
// Stop Middleware running on static files
// This matcher excludes all static files and Next.js internals
export const config = {
  matcher: [
    '/((?!.*\\.(?:css|js|jpg|jpeg|png|gif|svg|ico|woff|woff2|ttf|eot|json|xml)$|_next/static|_next/image|favicon.ico).*)',
    '/',
    '/(api|trpc)(.*)'
  ]
};
