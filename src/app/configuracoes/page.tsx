import { redirect } from "next/navigation";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Goal,
  Link2,
  LogOut,
  Monitor,
  Moon,
  PiggyBank,
  ReceiptText,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserRound,
  UsersRound,
  WalletCards,
  Wifi,
  type LucideIcon
} from "lucide-react";
import { auth, signOut } from "@/auth";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";

type Shortcut = {
  href: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "info" | "danger" | "warning";
};

const profileShortcuts: Shortcut[] = [
  { href: "/onboarding", label: "Editar renda", description: "Atualize suas fontes de renda", icon: WalletCards, tone: "primary" },
  { href: "/metas", label: "Metas", description: "Defina e acompanhe suas metas", icon: Target, tone: "primary" },
  { href: "/onboarding", label: "Datas importantes", description: "Gerencie vencimentos e datas", icon: CalendarDays, tone: "secondary" },
  { href: "/onboarding", label: "Reserva de imprevistos", description: "Configure sua reserva", icon: ShieldCheck, tone: "primary" }
];

const quickLinks: Shortcut[] = [
  { href: "/onboarding", label: "Perfil financeiro", icon: WalletCards, tone: "primary" },
  { href: "/rendas", label: "Rendas", icon: CircleDollarSign, tone: "secondary" },
  { href: "/contas", label: "Contas fixas", icon: ReceiptText, tone: "accent" },
  { href: "/cartoes", label: "Cartoes", icon: CreditCard, tone: "warning" },
  { href: "/gastos", label: "Gastos", icon: PiggyBank, tone: "danger" },
  { href: "/metas", label: "Metas", icon: Goal, tone: "warning" },
  { href: "/investimentos", label: "Investimentos", icon: BarChart3, tone: "accent" },
  { href: "/indicadores", label: "Indicadores", icon: Activity, tone: "info" }
];

const adminModules: Shortcut[] = [
  { href: "/admin/users", label: "Usuarios e acessos", icon: UsersRound, tone: "info" }
];

const toneClasses: Record<Shortcut["tone"], string> = {
  primary: "border-primary/40 bg-primary/10 text-primary",
  secondary: "border-secondary/40 bg-secondary/10 text-secondary",
  accent: "border-accent/40 bg-accent/10 text-accent",
  info: "border-sky-400/40 bg-sky-400/10 text-sky-300",
  danger: "border-destructive/40 bg-destructive/10 text-destructive",
  warning: "border-amber-400/40 bg-amber-400/10 text-amber-300"
};

const roleLabels: Record<string, string> = {
  SUPERADMIN: "Superadmin",
  ADMIN: "Admin",
  USER: "Gratuito"
};

async function signOutAction() {
  "use server";

  await signOut({ redirectTo: "/login" });
}

function isAdminRole(role?: string | null) {
  return role === "SUPERADMIN" || role === "ADMIN";
}

function getInitials(name?: string | null, email?: string | null) {
  const source = name || email || "Usuario";
  const parts = source
    .split(/[ .@_-]+/)
    .filter(Boolean)
    .slice(0, 2);

  return parts.map((part) => part[0]?.toUpperCase()).join("") || "U";
}

function ShortcutIcon({ icon: Icon, tone }: { icon: LucideIcon; tone: Shortcut["tone"] }) {
  return (
    <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-md border", toneClasses[tone])}>
      <Icon className="h-5 w-5" />
    </span>
  );
}

function ShortcutCard({ shortcut }: { shortcut: Shortcut }) {
  return (
    <a
      className="group flex min-h-20 items-center gap-4 rounded-md border bg-background/50 p-4 transition-colors hover:border-primary/40 hover:bg-muted/50"
      href={shortcut.href}
    >
      <ShortcutIcon icon={shortcut.icon} tone={shortcut.tone} />
      <span className="min-w-0 flex-1">
        <strong className="block text-sm font-semibold text-foreground">{shortcut.label}</strong>
        {shortcut.description ? <span className="mt-1 block text-xs leading-5 text-muted-foreground">{shortcut.description}</span> : null}
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </a>
  );
}

function PreferenceRow({
  icon: Icon,
  label,
  description,
  control,
  tone
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  control: React.ReactNode;
  tone: Shortcut["tone"];
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/70 py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <ShortcutIcon icon={Icon} tone={tone} />
        <div>
          <strong className="block text-sm font-semibold">{label}</strong>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}

function TogglePill({ checked }: { checked: boolean }) {
  return (
    <span
      aria-checked={checked}
      className={cn("inline-flex h-8 w-14 items-center rounded-full border p-1", checked ? "border-primary bg-primary" : "border-border bg-background")}
      role="switch"
    >
      <span className={cn("h-5 w-5 rounded-full bg-primary-foreground transition-transform", checked && "translate-x-6")} />
    </span>
  );
}

function SystemRow({
  icon: Icon,
  label,
  value,
  badge,
  tone = "info",
  href
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  badge: string;
  tone?: "healthy" | "info" | "neutral";
  href?: string;
}) {
  const content = (
    <>
      <div className="flex min-w-0 items-center gap-4">
        <ShortcutIcon icon={Icon} tone={tone === "healthy" ? "primary" : "info"} />
        <span className="min-w-0">
          <strong className="block text-sm font-semibold">{label}</strong>
          <span className="mt-1 block truncate text-sm text-muted-foreground">{value}</span>
        </span>
      </div>
      <span className="flex shrink-0 items-center gap-3">
        <StatusBadge tone={tone}>{badge}</StatusBadge>
        {href ? <ChevronRight className="h-4 w-4 text-muted-foreground" /> : null}
      </span>
    </>
  );

  if (href) {
    return (
      <a className="flex items-center justify-between gap-4 border-b border-border/70 py-4 last:border-b-0" href={href}>
        {content}
      </a>
    );
  }

  return <div className="flex items-center justify-between gap-4 border-b border-border/70 py-4 last:border-b-0">{content}</div>;
}

export default async function ConfiguracoesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const userName = session.user.name ?? "Deryck Ferreira";
  const userEmail = session.user.email ?? "Sem e-mail na sessao";
  const planLabel = roleLabels[String(session.user.role ?? "USER")] ?? "Gratuito";
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";
  const visibleQuickLinks = isAdminRole(session.user.role) ? [...quickLinks, ...adminModules] : quickLinks;

  return (
    <main className={surfaceClasses.page}>
      <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-end">
        <div>
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-md border border-primary/40 bg-primary/10 text-primary">
              <Settings className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-4xl font-semibold tracking-normal">Configuracoes</h1>
              <p className="mt-2 text-base text-muted-foreground">Personalize sua experiencia e gerencie suas preferencias.</p>
            </div>
          </div>
        </div>

        <article className="flex items-center gap-4 rounded-lg border border-accent/40 bg-accent/10 p-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
            <Sparkles className="h-7 w-7" />
          </span>
          <div>
            <strong className="block text-base">Tudo sob controle</strong>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Suas configuracoes ajudam a deixar o Derycash do seu jeito.</p>
          </div>
        </article>
      </header>

      <section className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <SectionCard title="Conta" action={<UserRound aria-hidden="true" className="h-6 w-6 text-primary" />}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 text-4xl font-semibold text-primary">
              {getInitials(userName, userEmail)}
            </div>
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold tracking-normal">{userName}</h2>
              <p className="mt-2 break-all text-sm text-muted-foreground">{userEmail}</p>
              <p className="mt-4 text-sm text-muted-foreground">Plano atual</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <strong>{planLabel}</strong>
                <StatusBadge tone={session.user.role === "USER" ? "info" : "attention"}>{session.user.role ?? "USER"}</StatusBadge>
              </div>
            </div>
          </div>

          <form action={signOutAction} className="mt-6">
            <Button className="h-12 w-full justify-between border-destructive/35 text-destructive hover:bg-destructive/10" type="submit" variant="ghost">
              <span className="inline-flex items-center gap-3">
                <LogOut className="h-5 w-5" />
                Sair da conta
              </span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title="Perfil financeiro"
          description="Gerencie suas informacoes financeiras e objetivos."
          action={<Activity aria-hidden="true" className="h-6 w-6 text-primary" />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {profileShortcuts.map((shortcut) => (
              <ShortcutCard key={`${shortcut.href}-${shortcut.label}`} shortcut={shortcut} />
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <SectionCard title="Preferencias" description="Personalize sua experiencia no Derycash." action={<SlidersHorizontal className="h-6 w-6 text-accent" />}>
          <PreferenceRow
            icon={Moon}
            label="Tema da aplicacao"
            description="Escolha entre claro, escuro ou automatico."
            tone="accent"
            control={
              <Button className="min-w-36 justify-between" type="button" variant="secondary">
                Escuro
                <ChevronRight className="h-4 w-4 rotate-90" />
              </Button>
            }
          />
          <PreferenceRow
            icon={Sparkles}
            label="Animacoes"
            description="Ativar ou desativar animacoes na interface."
            tone="accent"
            control={<TogglePill checked />}
          />
          <PreferenceRow
            icon={SlidersHorizontal}
            label="Modo de visualizacao"
            description="Escolha entre visao simples ou detalhada."
            tone="accent"
            control={
              <Button className="min-w-36 justify-between" type="button" variant="secondary">
                Detalhado
                <ChevronRight className="h-4 w-4 rotate-90" />
              </Button>
            }
          />
        </SectionCard>

        <SectionCard
          title="Sistema"
          description="Informacoes tecnicas e integracoes do sistema."
          action={<Monitor aria-hidden="true" className="h-6 w-6 text-secondary" />}
        >
          <SystemRow icon={Wifi} label="API conectada" value={apiUrl} badge="Conectada" tone="healthy" />
          <SystemRow icon={BadgeCheck} label="Versao da aplicacao" value="v1.2.4" badge="Atualizado" tone="info" />
          <SystemRow icon={Check} label="Status do sistema" value="Todos os servicos operando normalmente" badge="Operacional" tone="healthy" />
          <SystemRow icon={Link2} label="Links internos" value="Acesse modulos e funcionalidades" badge="Abrir" href="#atalhos" />
        </SectionCard>
      </section>

      <SectionCard
        className="mt-5"
        id="atalhos"
        title="Acesso rapido"
        description="Navegue rapidamente para as principais areas do Derycash."
        action={
          <Button asChild variant="ghost">
            <a href="/dashboard">
              Ver todas as areas
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleQuickLinks.map((shortcut) => (
            <ShortcutCard key={`${shortcut.href}-${shortcut.label}`} shortcut={shortcut} />
          ))}
        </div>
      </SectionCard>
    </main>
  );
}
