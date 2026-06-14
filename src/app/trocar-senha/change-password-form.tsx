"use client";

import { CheckCircle2, Eye, EyeOff, KeyRound } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getApiUrl } from "@/lib/api";
import { focusRingClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";

type ChangePasswordFormProps = {
  email: string;
  token: string;
};

type PasswordField = "current" | "new" | "confirm";

const inputClassName = cn(
  "h-11 w-full rounded-md border bg-background px-3 pr-11 text-base text-foreground shadow-sm transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

function getPasswordChecks(password: string) {
  return [
    { label: "Pelo menos 8 caracteres", passed: password.length >= 8 },
    { label: "Tem letras", passed: /[a-zA-Z]/.test(password) },
    { label: "Tem numero", passed: /\d/.test(password) }
  ];
}

export function ChangePasswordForm({ email, token }: ChangePasswordFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [visibleFields, setVisibleFields] = useState<Record<PasswordField, boolean>>({
    current: false,
    new: false,
    confirm: false
  });
  const passwordChecks = getPasswordChecks(newPassword);
  const isStrongEnough = passwordChecks.every((check) => check.passed);

  function toggleVisibility(field: PasswordField) {
    setVisibleFields((current) => ({ ...current, [field]: !current[field] }));
  }

  function passwordType(field: PasswordField) {
    return visibleFields[field] ? "text" : "password";
  }

  async function handleChangePassword(formData: FormData) {
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    setError(null);

    if (newPassword !== confirmPassword) {
      setError("A confirmacao precisa ser igual a nova senha.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("A nova senha precisa ser diferente da senha atual.");
      return;
    }

    if (!isStrongEnough) {
      setError("Use uma senha com pelo menos 8 caracteres, letras e numero.");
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
    <section className="rounded-lg border bg-card p-6 shadow-xl shadow-black/10">
      <h2 className="text-xl font-semibold">Nova senha</h2>
      <p className="mt-2 text-sm text-muted-foreground">{email}</p>

      <form action={handleChangePassword} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Senha atual
          <span className="relative">
            <input
              className={inputClassName}
              name="currentPassword"
              type={passwordType("current")}
              autoComplete="current-password"
              required
            />
            <button
              aria-label={visibleFields.current ? "Ocultar senha atual" : "Mostrar senha atual"}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => toggleVisibility("current")}
              type="button"
            >
              {visibleFields.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Nova senha
          <span className="relative">
            <input
              className={inputClassName}
              name="newPassword"
              type={passwordType("new")}
              autoComplete="new-password"
              minLength={8}
              onChange={(event) => setNewPassword(event.target.value)}
              required
            />
            <button
              aria-label={visibleFields.new ? "Ocultar nova senha" : "Mostrar nova senha"}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => toggleVisibility("new")}
              type="button"
            >
              {visibleFields.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <ul className="grid gap-2 rounded-md border bg-background/70 p-3 text-xs text-muted-foreground">
          {passwordChecks.map((check) => (
            <li className={cn("flex items-center gap-2", check.passed && "text-primary")} key={check.label}>
              <CheckCircle2 className="h-4 w-4" />
              {check.label}
            </li>
          ))}
        </ul>

        <label className="grid gap-2 text-sm font-medium">
          Confirmar nova senha
          <span className="relative">
            <input
              className={inputClassName}
              name="confirmPassword"
              type={passwordType("confirm")}
              autoComplete="new-password"
              minLength={8}
              required
            />
            <button
              aria-label={visibleFields.confirm ? "Ocultar confirmacao" : "Mostrar confirmacao"}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => toggleVisibility("confirm")}
              type="button"
            >
              {visibleFields.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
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
