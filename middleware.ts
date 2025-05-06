// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define the paths that require authentication
const protectedRoutes = [
  "/",
  "/issues/new",
  "/issues",
  // Add other protected routes here
];

export function middleware(request: NextRequest) {
  // Assume your authentication token is stored in a cookie named 'auth_token'
  const authToken = request.cookies.get("authjs.session-token");

  const url = request.nextUrl.clone();
  const isProtectedRoute = protectedRoutes.some((route) =>
    url.pathname.startsWith(route),
  );

  // If the user is trying to access a protected route and has no auth token
  if (isProtectedRoute && !authToken) {
    // Redirect them to the login page
    url.pathname = "/signin"; // Replace with your actual login page path
    url.searchParams.set(
      "from",
      request.nextUrl.pathname + request.nextUrl.search,
    ); // Optional: add a redirect back after login
    return NextResponse.redirect(url);
  }

  // If the user is authenticated or accessing a public page, allow the request to proceed
  return NextResponse.next();
}

// Optional: Configure the middleware to run only on specific paths
export const config = {
  matcher: [
    "/", // Apply to /dashboard and all sub-paths
    "/issues/:path*",
    // '/settings/:path*',
    // You can also use regex for more complex matching
  ],
};
