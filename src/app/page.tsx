import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  CreditCard,
  Gauge,
  Lock,
  PlayCircle,
  RefreshCcw,
  ShieldCheck,
  WalletCards,
  Zap,
  type LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#recursos", label: "Recursos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#sobre", label: "Sobre" },
  { href: "#empresas", label: "Para empresas" }
];

const sidebarItems = ["Dashboard", "Rendas", "Contas", "Cartoes", "Gastos", "Metas", "Investimentos"];

const metricCards = [
  { label: "Grana livre agora", value: "R$ 3.489,00", detail: "87% da renda livre", tone: "primary", icon: WalletCards },
  { label: "Renda prevista", value: "R$ 4.000,00", detail: "Mes atual", tone: "secondary", icon: Activity },
  { label: "Contas pendentes", value: "0 boletos", detail: "Tudo em dia", tone: "accent", icon: BadgeCheck },
  { label: "Fatura atual", value: "R$ 224,15", detail: "Fecha em 22/06", tone: "danger", icon: CreditCard },
  { label: "Valor reservado", value: "R$ 511,00", detail: "Meta + reserva", tone: "accent", icon: ShieldCheck },
  { label: "Gastos avulsos", value: "R$ 180,00", detail: "Este mes", tone: "warning", icon: BarChart3 }
];

const featureCards = [
  {
    icon: ShieldCheck,
    title: "Decisao antes do gasto",
    text: "Simule uma compra e veja se ela cabe no mes antes de passar o cartao."
  },
  {
    icon: RefreshCcw,
    title: "Compromissos no calculo",
    text: "Renda, contas, fatura, parcelas e metas entram na mesma conta."
  },
  {
    icon: BarChart3,
    title: "Resumo que fala claro",
    text: "O painel mostra a grana livre real sem depender de planilha."
  }
];

const trustItems = [
  { icon: Lock, title: "Seus dados protegidos", text: "Seguranca de ponta" },
  { icon: RefreshCcw, title: "Sincronize tudo", text: "Bancos e cartoes" },
  { icon: ShieldCheck, title: "Privacidade total", text: "Voce no controle" }
];

const toneClasses: Record<string, string> = {
  primary: "border-primary/40 bg-primary/10 text-primary",
  secondary: "border-secondary/40 bg-secondary/10 text-secondary",
  accent: "border-accent/40 bg-accent/10 text-accent",
  danger: "border-destructive/40 bg-destructive/10 text-destructive",
  warning: "border-amber-400/40 bg-amber-400/10 text-amber-300"
};

function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("grid h-10 w-10 place-items-center rounded-md border border-primary/40 bg-primary/10 text-primary", className)}>
      <Zap className="h-6 w-6" />
    </span>
  );
}

function DashboardMetric({
  label,
  value,
  detail,
  tone,
  icon: Icon
}: {
  label: string;
  value: string;
  detail: string;
  tone: string;
  icon: LucideIcon;
}) {
  return (
    <article className="rounded-md border bg-background/55 p-3">
      <div className="flex items-start gap-3">
        <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-md border", toneClasses[tone])}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs text-muted-foreground">{label}</p>
          <strong className="mt-1 block truncate text-lg font-semibold">{value}</strong>
          <p className="mt-1 truncate text-xs text-muted-foreground">{detail}</p>
        </div>
      </div>
    </article>
  );
}

function DashboardPreview() {
  return (
    <div className="relative w-full min-w-0 rounded-lg border border-secondary/35 bg-background/85 p-3 shadow-2xl shadow-black/40">
      <div className="grid min-h-[32rem] overflow-hidden rounded-md border bg-card/80 lg:grid-cols-[10.5rem_minmax(0,1fr)]">
        <aside className="hidden border-r bg-background/60 p-4 lg:block">
          <div className="mb-5 flex items-center gap-2">
            <LogoMark className="h-7 w-7" />
            <strong className="text-sm">Derycash</strong>
          </div>
          <nav className="grid gap-1">
            {sidebarItems.map((item) => (
              <span
                className={cn(
                  "rounded-md px-3 py-2 text-xs text-muted-foreground",
                  item === "Dashboard" && "bg-primary/10 text-primary"
                )}
                key={item}
              >
                {item}
              </span>
            ))}
          </nav>
          <div className="mt-8 rounded-md border bg-card p-3">
            <p className="text-xs font-medium text-primary">Dica rapida</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Registre suas compras e mantenha a grana respirando.</p>
          </div>
        </aside>

        <section className="min-w-0 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                <Activity className="h-3.5 w-3.5" />
                Resumo financeiro
              </p>
              <h2 className="mt-1 text-xl font-semibold">Resumo financeiro</h2>
            </div>
            <Button className="h-9" type="button">
              Registrar gasto
            </Button>
          </div>

          <div className="mt-4 rounded-lg border border-secondary/25 bg-gradient-to-br from-secondary/10 via-background/70 to-accent/15 p-4">
            <div className="grid gap-5 md:grid-cols-[10rem_minmax(0,1fr)_9rem] md:items-center">
              <div className="grid h-36 w-36 place-items-center rounded-full border-[12px] border-primary text-center">
                <div>
                  <span className="block text-xs text-muted-foreground">R$</span>
                  <strong className="text-2xl">3.489</strong>
                  <span className="mt-1 block text-xs text-muted-foreground">livres agora</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Quanto da grana ainda respira?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  A grana ainda tem margem para escolhas conscientes.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-md border border-primary/35 bg-primary/10 px-3 py-1 text-xs text-primary">Respirando bem</span>
                  <span className="rounded-md border bg-background/60 px-3 py-1 text-xs text-muted-foreground">87% da renda prevista livre</span>
                </div>
              </div>
              <div className="hidden justify-items-center text-primary md:grid">
                <Activity className="h-20 w-20" />
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {metricCards.map((card) => (
              <DashboardMetric key={card.label} {...card} />
            ))}
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
            <article className="rounded-md border bg-background/45 p-4">
              <div className="mb-3 flex items-center justify-between">
                <strong className="text-sm">Gastos por categoria</strong>
                <span className="text-xs text-muted-foreground">Este mes</span>
              </div>
              <div className="flex h-32 items-end gap-3">
                {[72, 52, 38, 28, 22].map((height, index) => (
                  <div className="flex flex-1 flex-col items-center gap-2" key={height}>
                    <span
                      className={cn(
                        "w-full rounded-t-md",
                        index === 0 ? "bg-primary" : index === 1 ? "bg-secondary" : index === 2 ? "bg-accent" : "bg-amber-400"
                      )}
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground">{["Ali", "Tran", "Saude", "Lazer", "Outros"][index]}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-md border bg-background/45 p-4">
              <strong className="text-sm">Proximos movimentos</strong>
              <div className="mt-4 grid gap-3 text-xs">
                {[
                  ["05", "Salario principal", "+ R$ 2.400,00", "text-primary"],
                  ["14", "Almoco", "- R$ 35,00", "text-destructive"],
                  ["20", "Adiantamento", "+ R$ 1.600,00", "text-primary"]
                ].map(([day, title, value, color]) => (
                  <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-2" key={title}>
                    <span className="rounded-md border bg-card px-2 py-1 text-center text-primary">{day}</span>
                    <span className="truncate text-muted-foreground">{title}</span>
                    <strong className={color}>{value}</strong>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section className="mx-auto flex min-h-[88vh] w-full max-w-[1440px] flex-col px-5 py-5 md:px-8">
        <nav className="flex items-center justify-between gap-5">
          <Link className="flex items-center gap-3 text-lg font-semibold tracking-normal" href="/">
            <LogoMark />
            Derycash
          </Link>

          <div className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex">
            {navItems.map((item) => (
              <a className="transition-colors hover:text-foreground" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <a href="/login">Entrar</a>
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <a href="/login">
                Abrir minha conta
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </nav>

        <div className="grid flex-1 gap-10 py-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(46rem,1fr)] lg:items-center">
          <section className="min-w-0">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-normal text-primary">
              <Activity className="h-4 w-4" />
              Controle financeiro sem cara de planilha
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-foreground md:text-7xl">
              Derycash mostra quanto <span className="text-primary">dinheiro</span> voce realmente{" "}
              <span className="text-secondary">pode usar.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              Organize renda, contas, cartao, metas e investimentos para descobrir se a grana ainda respira antes de assumir
              mais um compromisso.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-14 px-6 text-base">
                <a href="/dashboard">
                  Abrir dashboard
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild className="h-14 px-6 text-base" variant="secondary">
                <a href="#como-funciona">
                  <PlayCircle className="h-5 w-5" />
                  Ver como funciona
                </a>
              </Button>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {trustItems.map((item) => (
                <article className="flex items-start gap-3" key={item.title}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-primary/35 bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-sm">{item.title}</strong>
                    <span className="mt-1 block text-xs text-muted-foreground">{item.text}</span>
                  </span>
                </article>
              ))}
            </div>
          </section>

          <DashboardPreview />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-5 pb-10 md:grid-cols-3 md:px-8" id="recursos">
        {featureCards.map((feature) => (
          <article key={feature.title} className="rounded-lg border bg-card/80 p-7 shadow-xl shadow-black/15">
            <span className="grid h-14 w-14 place-items-center rounded-md border border-primary/35 bg-primary/10 text-primary">
              <feature.icon className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-xl font-semibold tracking-normal">{feature.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-5 pb-16 md:grid-cols-3 md:px-8" id="como-funciona">
        {[
          ["1", "Conecte sua realidade", "Informe renda, datas, contas, cartoes e o que voce quer reservar."],
          ["2", "Veja a grana livre", "O painel junta compromissos, fatura e gastos para mostrar o valor que ainda respira."],
          ["3", "Simule antes", "Teste compras e entenda o impacto antes de transformar uma vontade em compromisso."]
        ].map(([step, title, text]) => (
          <article className="rounded-lg border bg-background/60 p-6" key={step}>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-secondary/40 bg-secondary/10 text-secondary">{step}</span>
            <h2 className="mt-5 text-xl font-semibold tracking-normal">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
