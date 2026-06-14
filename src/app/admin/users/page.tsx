import { redirect } from "next/navigation";
import { KeyRound, ShieldCheck, UserPlus, UsersRound } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { InlineHelpText } from "@/components/help/inline-help-text";
import { Button } from "@/components/ui/button";
import { getApiUserId, getManagedUsers, type ManagedUser } from "@/lib/api";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { createUser, resetUserPassword, toggleUserDisabled, updateUser } from "./actions";

const adminRoles = ["SUPERADMIN", "ADMIN"];
const roleOptions: Array<{ value: ManagedUser["role"]; label: string; description: string }> = [
  { value: "USER", label: "Usuario", description: "Acesso normal ao app." },
  { value: "ADMIN", label: "Admin", description: "Pode gerenciar usuarios comuns." },
  { value: "SUPERADMIN", label: "Superadmin", description: "Controle administrativo completo." }
];

const roleLabels: Record<ManagedUser["role"], string> = {
  SUPERADMIN: "Superadmin",
  ADMIN: "Admin",
  USER: "Usuario"
};

const roleTones: Record<ManagedUser["role"], "info" | "attention" | "neutral"> = {
  SUPERADMIN: "attention",
  ADMIN: "info",
  USER: "neutral"
};

const inputClassName = cn(
  "h-11 rounded-md border bg-background px-3 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

function isAdminRole(role?: string | null) {
  return Boolean(role && adminRoles.includes(role));
}

function visibleRoleOptions(currentRole?: string | null) {
  return currentRole === "SUPERADMIN" ? roleOptions : roleOptions.filter((option) => option.value === "USER");
}

function formatDisabledAt(value: string | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(value));
}

function RoleSelect({
  currentRole,
  defaultValue,
  name = "role"
}: {
  currentRole?: string | null;
  defaultValue: ManagedUser["role"];
  name?: string;
}) {
  return (
    <select className={inputClassName} defaultValue={defaultValue} name={name}>
      {visibleRoleOptions(currentRole).map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default async function AdminUsersPage() {
  const session = await auth();

  if (!session?.user || !getApiUserId(session.user)) {
    redirect("/login");
  }

  if (!isAdminRole(session.user.role)) {
    redirect("/dashboard");
  }

  const users = await getManagedUsers(session.user);
  const activeUsers = users.filter((user) => !user.disabledAt);
  const pendingPasswordUsers = users.filter((user) => user.mustChangePassword);

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Administracao"
        title="Gestao de usuarios"
        description="Crie acessos, ajuste perfis, desative contas e force troca de senha quando precisar."
        action={
          <Button asChild variant="secondary">
            <a href="/configuracoes">Configuracoes</a>
          </Button>
        }
      />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard label="Usuarios" value={String(users.length)} description="Contas cadastradas no Derycash." />
        <MetricCard label="Ativos" value={String(activeUsers.length)} description="Usuarios liberados para entrar." tone="healthy" />
        <MetricCard
          label="Troca pendente"
          value={String(pendingPasswordUsers.length)}
          description="Contas que ainda precisam definir nova senha."
          tone={pendingPasswordUsers.length > 0 ? "attention" : "healthy"}
        />
      </section>

      <SectionCard
        className="mt-8"
        eyebrow="Novo acesso"
        title="Criar usuario"
        description="Senha vazia usa a senha padrao configurada no backend e exige troca no primeiro acesso."
        action={<UserPlus aria-hidden="true" className="h-5 w-5 text-secondary" />}
      >
        <form action={createUser} className="grid gap-4 lg:grid-cols-[1fr_1fr_12rem_14rem_auto] lg:items-end">
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Nome</span>
            <input className={inputClassName} name="name" placeholder="Nome do usuario" type="text" />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">E-mail</span>
            <input className={inputClassName} name="email" placeholder="usuario@email.com" required type="email" />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Perfil</span>
            <RoleSelect currentRole={session.user.role} defaultValue="USER" />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Senha temporaria</span>
            <input className={inputClassName} minLength={8} name="password" placeholder="Opcional" type="password" />
          </label>
          <Button type="submit">
            <UserPlus className="h-4 w-4" />
            Criar
          </Button>
        </form>
        <InlineHelpText className="mt-5">
          Usuarios criados por aqui entram com troca obrigatoria de senha, mesmo quando a senha temporaria e informada manualmente.
        </InlineHelpText>
      </SectionCard>

      <section className="mt-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-secondary">Lista administrativa</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-normal">Usuarios cadastrados</h2>
          </div>
          <StatusBadge tone="info">{roleLabels[session.user.role as ManagedUser["role"]] ?? "Admin"}</StatusBadge>
        </div>

        {users.length === 0 ? (
          <EmptyState
            className="mt-6"
            icon={UsersRound}
            eyebrow="Usuarios"
            title="Nenhum usuario cadastrado"
            description="Crie o primeiro usuario administrado para validar o fluxo de acesso."
          />
        ) : (
          <div className="mt-5 grid gap-4">
            {users.map((user) => {
              const disabledAt = formatDisabledAt(user.disabledAt);
              const isCurrentUser = user.id === session.user.id;
              const canEditRole = session.user.role === "SUPERADMIN" || user.role === "USER";

              return (
                <article key={user.id} className="rounded-lg border bg-card/80 p-5">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-semibold tracking-normal">{user.name ?? user.email ?? "Usuario sem nome"}</h3>
                        <StatusBadge tone={roleTones[user.role]}>{roleLabels[user.role]}</StatusBadge>
                        {user.disabledAt ? <StatusBadge tone="danger">Desativado</StatusBadge> : <StatusBadge tone="healthy">Ativo</StatusBadge>}
                        {user.mustChangePassword ? <StatusBadge tone="attention">Troca obrigatoria</StatusBadge> : null}
                        {isCurrentUser ? <StatusBadge tone="info">Voce</StatusBadge> : null}
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{user.email ?? "Sem e-mail"}</p>
                      {disabledAt ? <p className="mt-1 text-xs text-muted-foreground">Desativado em {disabledAt}</p> : null}
                    </div>

                    <form action={toggleUserDisabled}>
                      <input name="userId" type="hidden" value={user.id} />
                      <input name="disabled" type="hidden" value={String(Boolean(user.disabledAt))} />
                      <Button disabled={isCurrentUser} type="submit" variant="secondary">
                        <ShieldCheck className="h-4 w-4" />
                        {user.disabledAt ? "Reativar" : "Desativar"}
                      </Button>
                    </form>
                  </div>

                  <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
                    <form action={updateUser} className="grid gap-4 md:grid-cols-[1fr_1fr_12rem_auto] md:items-end">
                      <input name="userId" type="hidden" value={user.id} />
                      <label className="grid gap-2 text-sm">
                        <span className="font-medium text-foreground">Nome</span>
                        <input className={inputClassName} defaultValue={user.name ?? ""} name="name" placeholder="Nome" type="text" />
                      </label>
                      <label className="grid gap-2 text-sm">
                        <span className="font-medium text-foreground">E-mail</span>
                        <input className={inputClassName} defaultValue={user.email ?? ""} name="email" required type="email" />
                      </label>
                      <label className="grid gap-2 text-sm">
                        <span className="font-medium text-foreground">Perfil</span>
                        {canEditRole ? (
                          <RoleSelect currentRole={session.user.role} defaultValue={user.role} />
                        ) : (
                          <>
                            <input name="role" type="hidden" value={user.role} />
                            <input className={inputClassName} disabled value={roleLabels[user.role]} />
                          </>
                        )}
                      </label>
                      <Button type="submit" variant="secondary">
                        Salvar
                      </Button>
                    </form>

                    <form action={resetUserPassword} className="grid gap-3 md:grid-cols-[1fr_auto] xl:grid-cols-1">
                      <input name="userId" type="hidden" value={user.id} />
                      <label className="grid gap-2 text-sm">
                        <span className="font-medium text-foreground">Resetar senha</span>
                        <input className={inputClassName} minLength={8} name="password" placeholder="Senha temporaria" type="password" />
                      </label>
                      <Button type="submit" variant="secondary">
                        <KeyRound className="h-4 w-4" />
                        Resetar
                      </Button>
                    </form>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
