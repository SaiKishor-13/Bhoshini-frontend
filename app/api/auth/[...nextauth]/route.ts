import NextAuth, { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";

const LOGIN_URL = "https://uo0oncfe66.execute-api.ap-south-1.amazonaws.com/login";

type ExtendedToken = JWT & {
  id?: string;
  level?: string;
};

type SessionUser = {
  id?: string;
  level?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const response = await fetch(LOGIN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          const user = await response.json().catch(() => null);

          if (!response.ok || !user) {
            return null;
          }

          return {
            id: user.id ?? user.pk ?? user.userId ?? credentials.email,
            name: user.name ?? user.username ?? credentials.email,
            email: user.email ?? credentials.email,
            level: user.level,
          };
        } catch (error) {
          console.error("Login API error:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
  callbacks: {
    // Attach extra user data (like user ID and level) to the token
    async jwt({ token, user }) {
      const nextToken = token as ExtendedToken;

      if (user) {
        nextToken.id = user.id;
        nextToken.level = "level" in user ? (user.level as string | undefined) : undefined;
      }
      return nextToken;
    },
    // Pass the token data into the client-side session
    async session({ session, token }) {
      if (session.user) {
        const sessionUser = session.user as SessionUser;
        const nextToken = token as ExtendedToken;

        sessionUser.id = nextToken.id;
        sessionUser.level = nextToken.level;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login", // Redirect unauthorized users to your custom login page
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
