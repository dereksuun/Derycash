import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ChangePasswordForm } from "./change-password-form";

export default async function ChangePasswordPage() {
  const session = await auth();

  if (!session?.user?.appToken || !session.user.email) {
    redirect("/login");
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-5xl grid-cols-1 items-center gap-10 px-8 py-10 lg:grid-cols-[1fr_420px]">
      <section>
        <p className="text-sm font-medium text-secondary">Primeiro acesso</p>
        <h1 className="mt-4 max-w-2xl text-5xl font-semibold tracking-normal">Troque sua senha padrao</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          Sua conta foi criada com uma senha temporaria. Defina uma senha nova para liberar o acesso ao app.
        </p>
      </section>

      <ChangePasswordForm email={session.user.email} token={session.user.appToken} />
    </main>
  );
}
