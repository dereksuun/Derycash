import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { auth } from "@/auth";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { surfaceClasses } from "@/lib/ui/tokens";
import { ChangePasswordForm } from "./change-password-form";

export default async function ChangePasswordPage() {
  const session = await auth();

  if (!session?.user?.appToken || !session.user.email) {
    redirect("/login");
  }

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Primeiro acesso"
        title="Troque sua senha padrao"
        description="Sua conta foi criada com uma senha temporaria. Defina uma senha nova para liberar o acesso ao app."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem]">
        <SectionCard
          title="Antes de continuar"
          description="Esse passo protege sua conta e remove o bloqueio de primeiro acesso."
          action={<ShieldCheck aria-hidden="true" className="h-5 w-5 text-secondary" />}
        >
          <ul className="grid gap-3 text-sm text-muted-foreground">
            <li>Use uma senha que voce nao reutiliza em outros lugares.</li>
            <li>Depois de salvar, sua sessao sera renovada automaticamente.</li>
            <li>Se esquecer a senha temporaria, peça um reset para um administrador.</li>
          </ul>
        </SectionCard>

        <ChangePasswordForm email={session.user.email} token={session.user.appToken} />
      </div>
    </main>
  );
}
