import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { getApiUrl, type AuthUser } from "@/lib/api";

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "");
        const password = String(credentials?.password ?? "");

        const response = await fetch(`${getApiUrl()}/api/auth/login`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
          return null;
        }

        const data = (await response.json()) as { token: string; user: AuthUser };

        return {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          image: data.user.image,
          appToken: data.token,
          role: data.user.role,
          mustChangePassword: data.user.mustChangePassword
        };
      }
    }),
    ...(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
      ? [
          GitHub({
            clientId: process.env.AUTH_GITHUB_ID,
            clientSecret: process.env.AUTH_GITHUB_SECRET
          })
        ]
      : []),
    ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET
          })
        ]
      : [])
  ],
  pages: {
    signIn: "/login"
  },
  callbacks: {
    authorized({ auth: session, request }) {
      const isInternalRoute = [
        "/dashboard",
        "/onboarding",
        "/rendas",
        "/contas",
        "/cartoes",
        "/gastos",
        "/metas",
        "/posso-gastar",
        "/investimentos",
        "/indicadores",
        "/configuracoes",
        "/trocar-senha"
      ].some((path) => request.nextUrl.pathname.startsWith(path));

      if (!isInternalRoute) return true;
      if (!session?.user) return false;

      const mustChangePassword = Boolean(session.user.mustChangePassword);

      if (mustChangePassword && !request.nextUrl.pathname.startsWith("/trocar-senha")) {
        return Response.redirect(new URL("/trocar-senha", request.nextUrl));
      }

      if (!mustChangePassword && request.nextUrl.pathname.startsWith("/trocar-senha")) {
        return Response.redirect(new URL("/dashboard", request.nextUrl));
      }

      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.appToken = user.appToken;
        token.role = user.role;
        token.mustChangePassword = user.mustChangePassword;
      }

      if (account?.provider === "google" && account.id_token) {
        const response = await fetch(`${getApiUrl()}/api/auth/google`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ idToken: account.id_token })
        });

        if (response.ok) {
          const data = (await response.json()) as { token: string; user: AuthUser };
          token.appToken = data.token;
          token.role = data.user.role;
          token.mustChangePassword = data.user.mustChangePassword;
          token.name = data.user.name;
          token.email = data.user.email;
          token.picture = data.user.image;
          token.sub = data.user.id;
        }
      }

      if (account?.provider === "github" && account.access_token) {
        const response = await fetch(`${getApiUrl()}/api/auth/github`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ accessToken: account.access_token })
        });

        if (response.ok) {
          const data = (await response.json()) as { token: string; user: AuthUser };
          token.appToken = data.token;
          token.role = data.user.role;
          token.mustChangePassword = data.user.mustChangePassword;
          token.name = data.user.name;
          token.email = data.user.email;
          token.picture = data.user.image;
          token.sub = data.user.id;
        }
      }

      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub ?? session.user.id;
      session.user.appToken = typeof token.appToken === "string" ? token.appToken : undefined;
      session.user.role = typeof token.role === "string" ? token.role : undefined;
      session.user.mustChangePassword = Boolean(token.mustChangePassword);

      return session;
    }
  }
});
