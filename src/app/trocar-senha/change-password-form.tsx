"use client";

import { KeyRound } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getApiUrl } from "@/lib/api";

type ChangePasswordFormProps = {
  email: string;
  token: string;
};

export function ChangePasswordForm({ email, token }: ChangePasswordFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleChangePassword(formData: FormData) {
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    setError(null);

    if (newPassword !== confirmPassword) {
      setError("A confirmacao precisa ser igual a nova senha.");
      return;
    }

    setIsSubmitting(true);

    const response = await fetch(`${getApiUrl()}/api/auth/change-password`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ currentPassword, newPassword })
    });

    if (!response.ok) {
      setIsSubmitting(false);
      setError("Nao foi possivel trocar a senha. Confira a senha atual.");
      return;
    }

    const result = await signIn("credentials", {
      email,
      password: newPassword,
      redirect: false
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError("Senha trocada, mas nao foi possivel renovar a sessao. Entre novamente.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <section className="rounded-lg border bg-card p-6 shadow-2xl shadow-black/20">
      <h2 className="text-xl font-semibold">Nova senha</h2>
      <p className="mt-2 text-sm text-muted-foreground">{email}</p>

      <form action={handleChangePassword} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Senha atual
          <input
            className="h-11 rounded-md border bg-background px-3 text-base outline-none transition focus:border-secondary"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Nova senha
          <input
            className="h-11 rounded-md border bg-background px-3 text-base outline-none transition focus:border-secondary"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Confirmar nova senha
          <input
            className="h-11 rounded-md border bg-background px-3 text-base outline-none transition focus:border-secondary"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            minLength={8}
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
          {isSubmitting ? "Salvando..." : "Trocar senha e entrar"}
        </Button>
      </form>
    </section>
  );
}
