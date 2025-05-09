// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define the paths that require authentication
const protectedRoutes = [
  "/",
  "/issues/:path*",
  // Add other protected routes here
];

const publicRoutes = ["/signin", "/signup", "/forgot-password"];

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("authjs.session-token");
  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );

  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (isProtectedRoute && !authToken && !isPublicRoute) {
    url.pathname = "/signin";
    url.searchParams.set(
      "from",
      request.nextUrl.pathname + request.nextUrl.search,
    );
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// // Optional: Configure the middleware to run only on specific paths
// export const config = {
//   matcher: [
//     "/", // Apply to /dashboard and all sub-paths
//     "/issues/:path*",
//     // '/settings/:path*',
//     // You can also use regex for more complex matching
//   ],
// };
