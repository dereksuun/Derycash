import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { getApiUrl, type AuthUser } from "@/lib/api";

async function exchangeSocialLogin(path: "/api/auth/google" | "/api/auth/github", body: unknown) {
  const response = await fetch(`${getApiUrl()}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error("Nao foi possivel concluir o login social no Derycash.");
  }

  const data = (await response.json()) as { token?: string; user?: AuthUser };

  if (!data.token || !data.user) {
    throw new Error("Login social sem token do app.");
  }

  return data as { token: string; user: AuthUser };
}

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

        if (!data.token) {
          return null;
        }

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
        "/relatorios",
        "/admin",
        "/configuracoes",
        "/trocar-senha"
      ].some((path) => request.nextUrl.pathname.startsWith(path));

      if (!isInternalRoute) return true;
      if (!session?.user) return false;

      if (!session.user.appToken) {
        return Response.redirect(new URL("/login", request.nextUrl));
      }

      if (
        request.nextUrl.pathname.startsWith("/admin") &&
        !["SUPERADMIN", "ADMIN"].includes(String(session.user.role ?? ""))
      ) {
        return Response.redirect(new URL("/dashboard", request.nextUrl));
      }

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
        const data = await exchangeSocialLogin("/api/auth/google", { idToken: account.id_token });
        token.appToken = data.token;
        token.role = data.user.role;
        token.mustChangePassword = data.user.mustChangePassword;
        token.name = data.user.name;
        token.email = data.user.email;
        token.picture = data.user.image;
        token.sub = data.user.id;
      }

      if (account?.provider === "github" && account.access_token) {
        const data = await exchangeSocialLogin("/api/auth/github", { accessToken: account.access_token });
        token.appToken = data.token;
        token.role = data.user.role;
        token.mustChangePassword = data.user.mustChangePassword;
        token.name = data.user.name;
        token.email = data.user.email;
        token.picture = data.user.image;
        token.sub = data.user.id;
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
