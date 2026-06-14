"use client";

import { KeyRound, LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type LoginFormProps = {
  githubEnabled: boolean;
  googleEnabled: boolean;
};

export function LoginForm({ githubEnabled, googleEnabled }: LoginFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handlePasswordLogin(formData: FormData) {
    setIsSubmitting(true);
    setError(null);

    const result = await signIn("credentials", {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      redirect: false
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError("Email ou senha invalidos.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <section className="rounded-lg border bg-card p-6 shadow-2xl shadow-black/20">
      <h2 className="text-xl font-semibold">Acessar conta</h2>
      <p className="mt-2 text-sm text-muted-foreground">Entre com a conta cadastrada no app.</p>

      <form action={handlePasswordLogin} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input
            className="h-11 rounded-md border bg-background px-3 text-base outline-none transition focus:border-secondary"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue="deryck.ferreira30@gmail.com"
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Senha
          <input
            className="h-11 rounded-md border bg-background px-3 text-base outline-none transition focus:border-secondary"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        {error ? (
          <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <Button className="w-full" type="submit" disabled={isSubmitting}>
          <KeyRound className="h-4 w-4" />
          {isSubmitting ? "Entrando..." : "Entrar com email e senha"}
        </Button>
      </form>

      <div className="my-6 h-px bg-border" />

      <div className="grid gap-3">
        <Button
          className="w-full"
          type="button"
          variant="secondary"
          disabled={!githubEnabled}
          onClick={() => void signIn("github", { callbackUrl: "/dashboard" })}
          title={githubEnabled ? "Entrar com GitHub" : "Configure AUTH_GITHUB_ID e AUTH_GITHUB_SECRET"}
        >
          <LogIn className="h-4 w-4" />
          Entrar com GitHub
        </Button>

        <Button
          className="w-full"
          type="button"
          variant="secondary"
          disabled={!googleEnabled}
          onClick={() => void signIn("google", { callbackUrl: "/dashboard" })}
          title={googleEnabled ? "Entrar com Google" : "Configure AUTH_GOOGLE_ID e AUTH_GOOGLE_SECRET"}
        >
          <LogIn className="h-4 w-4" />
          Entrar com Google
        </Button>

        {!githubEnabled || !googleEnabled ? (
          <p className="text-xs leading-5 text-muted-foreground">
            Google/GitHub estao desativados porque as credenciais OAuth nao estao configuradas no `.env.local`.
          </p>
        ) : null}
      </div>
    </section>
  );
}
