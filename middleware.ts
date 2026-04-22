import { withAuth } from "next-auth/middleware";

// Turbopack requires an explicit function export rather than a shorthand re-export
export default withAuth(
  function middleware(req) {
    // We don't need custom logic here, the wrapper handles the security check!
  },
  {
    callbacks: {
      // This explicitly tells NextAuth: "Only let them through if they have a token"
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    }
  }
);

// The matcher stays exactly the same
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/lesson/:path*",
    "/progress/:path*",
  ],
};