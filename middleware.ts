import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isProtectedRoute = createRouteMatcher(["/admin(.*)"])

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req) && !req.nextUrl.pathname.startsWith("/api")) {
    auth.protect()
  }
})

export const config = {
  matcher: ["/((?!api|.*\\..*|_next).*)", "/", "/api/admin/:path*"],
}
