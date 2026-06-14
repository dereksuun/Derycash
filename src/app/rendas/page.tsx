import { redirect } from "next/navigation";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  HandCoins,
  PencilLine,
  Plus,
  ReceiptText,
  ShieldCheck,
  Trash2,
  TrendingUp,
  WalletCards,
  Zap,
  type LucideIcon
} from "lucide-react";
import { auth } from "@/auth";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import { getIncomes } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { createIncome, deleteIncome } from "./actions";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric"
});

const inputClassName = cn(
  "h-12 w-full rounded-md border bg-background/80 px-3 text-sm text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

const incomeTypeLabel: Record<string, string> = {
  FREELA: "Freela",
  PIX: "Pix recebido",
  REEMBOLSO: "Reembolso",
  EXTRA: "Renda extra",
  OUTRO: "Outro"
};

function todayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

function isCurrentMonth(value: string) {
  const date = new Date(value);
  const now = new Date();
  return date.getUTCFullYear() === now.getUTCFullYear() && date.getUTCMonth() === now.getUTCMonth();
}

function pluralizeRecords(count: number) {
  return count === 1 ? "1 registro" : `${count} registros`;
}

function IncomeMetricCard({
  label,
  value,
  description,
  icon: Icon,
  tone
}: {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "info";
}) {
  const toneClasses = {
    primary: "border-primary/40 bg-primary/10 text-primary",
    secondary: "border-accent/40 bg-accent/10 text-accent",
    info: "border-secondary/40 bg-secondary/10 text-secondary"
  };

  return (
    <article className={cn(surfaceClasses.card, "min-h-36 overflow-hidden p-6")}>
      <div className="flex items-center gap-5">
        <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-full border", toneClasses[tone])}>
          <Icon className="h-8 w-8" />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <strong className="mt-2 block text-2xl font-semibold tracking-normal">{value}</strong>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </article>
  );
}

function IncomeTabs() {
  return (
    <div className="flex max-w-full overflow-x-auto rounded-lg border bg-card/70 p-1">
      <span className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-primary/10 px-5 text-sm font-medium text-primary shadow-inner shadow-primary/10">
        <Clock3 className="h-4 w-4" />
        Historico
      </span>
      <a
        className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md px-5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        href="#nova-renda"
      >
        <PencilLine className="h-4 w-4" />
        Nova entrada
      </a>
    </div>
  );
}

function IncomeEmptyState() {
  return (
    <article className={cn(surfaceClasses.subtleCard, "flex min-h-[30rem] items-center justify-center p-8 text-center")}>
      <div className="mx-auto max-w-2xl">
        <div className="mx-auto grid h-36 w-36 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-2xl shadow-primary/10">
          <WalletCards className="h-20 w-20" />
        </div>
        <h2 className="mt-6 text-3xl font-semibold tracking-normal">A grana extra ainda nao apareceu</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          Quando entrar freela, reembolso ou Pix recebido, ele vai aparecer aqui pra voce acompanhar.
        </p>
        <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
          {[
            { icon: Zap, text: "Registre qualquer entrada em segundos", tone: "text-primary bg-primary/10" },
            { icon: TrendingUp, text: "Acompanhe seus ganhos extras com facilidade", tone: "text-accent bg-accent/10" },
            { icon: BadgeCheck, text: "Tenha clareza sobre o que entrou de verdade", tone: "text-secondary bg-secondary/10" }
          ].map((item) => (
            <div className="flex items-start gap-3 rounded-md border bg-background/40 p-3 text-sm text-muted-foreground" key={item.text}>
              <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-md", item.tone)}>
                <item.icon className="h-4 w-4" />
              </span>
              {item.text}
            </div>
          ))}
        </div>
        <Button asChild className="mt-8" variant="secondary">
          <a href="#nova-renda">
            Cadastrar nova entrada
            <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </article>
  );
}

function IncomeForm() {
  return (
    <form action={createIncome} className={cn(surfaceClasses.subtleCard, "grid h-fit gap-5 p-6")} id="nova-renda">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary">
          <Plus className="h-6 w-6" />
        </span>
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Cadastrar renda</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Registre sua entrada extra em poucos passos.</p>
        </div>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="font-medium text-foreground">Descricao</span>
        <span className="relative">
          <input
            className={cn(inputClassName, "pr-10")}
            name="description"
            placeholder="Ex.: Freela de design, Reembolso, Pix recebido..."
            required
            type="text"
          />
          <ReceiptText className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </span>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-foreground">Valor (R$)</span>
          <span className="relative">
            <input className={cn(inputClassName, "pr-10")} inputMode="decimal" name="amount" placeholder="0,00" required type="text" />
            <CircleDollarSign className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </span>
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-foreground">Data</span>
          <span className="relative">
            <input className={cn(inputClassName, "pr-10")} defaultValue={todayInputValue()} name="receivedAt" required type="date" />
            <CalendarDays className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </span>
        </label>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="font-medium text-foreground">Tipo de entrada</span>
        <select className={inputClassName} defaultValue="EXTRA" name="type">
          <option value="FREELA">Freela</option>
          <option value="PIX">Pix recebido</option>
          <option value="REEMBOLSO">Reembolso</option>
          <option value="EXTRA">Renda extra</option>
          <option value="OUTRO">Outro</option>
        </select>
      </label>

      <Button className="h-13 text-base" type="submit">
        <ShieldCheck className="h-4 w-4" />
        Salvar renda
      </Button>

      <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-primary" />
        Seus dados sao privados e seguros.
      </p>
    </form>
  );
}

export default async function RendasPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const incomes = await getIncomes(session.user);
  const currentMonthIncomes = incomes.filter((income) => isCurrentMonth(income.receivedAt));
  const currentMonthTotalCents = currentMonthIncomes.reduce((total, income) => total + income.amountCents, 0);
  const currentMonthExtraCents = currentMonthIncomes
    .filter((income) => income.type === "EXTRA" || income.type === "FREELA" || income.type === "PIX")
    .reduce((total, income) => total + income.amountCents, 0);
  const totalCents = incomes.reduce((total, income) => total + income.amountCents, 0);

  return (
    <main className={surfaceClasses.page}>
      <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <Activity className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-semibold tracking-normal">Rendas</h1>
          </div>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Registre freelas, reembolsos, Pix recebidos e qualquer entrada extra que muda a grana livre do mes.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <HelpButton label="Como usar esta pagina?" />
          <Button asChild>
            <a href="#nova-renda">
              <Plus className="h-4 w-4" />
              Nova entrada
            </a>
          </Button>
        </div>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <IncomeMetricCard
          icon={WalletCards}
          label="Entradas no mes"
          value={formatCurrency(currentMonthTotalCents)}
          description={pluralizeRecords(currentMonthIncomes.length)}
          tone="primary"
        />
        <IncomeMetricCard
          icon={Plus}
          label="Extra no mes"
          value={formatCurrency(currentMonthExtraCents)}
          description={pluralizeRecords(currentMonthIncomes.filter((income) => income.type !== "REEMBOLSO").length)}
          tone="secondary"
        />
        <IncomeMetricCard
          icon={BarChart3}
          label="Historico total"
          value={formatCurrency(totalCents)}
          description="Total de entradas"
          tone="info"
        />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_34rem]">
        <div className="grid gap-0">
          <IncomeTabs />
          <div className="-mt-px">
            {incomes.length === 0 ? (
              <IncomeEmptyState />
            ) : (
              <section className={cn(surfaceClasses.subtleCard, "grid gap-4 rounded-tl-none p-5")}>
                {incomes.map((income) => (
                  <article className="rounded-md border bg-background/55 p-4" key={income.id}>
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                          <HandCoins className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg font-semibold tracking-normal">{income.description}</h2>
                            <span className="rounded-md bg-primary/15 px-2 py-1 text-xs font-medium text-primary">
                              {incomeTypeLabel[income.type] ?? income.type}
                            </span>
                          </div>
                          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-4 w-4" />
                            Recebido em {dateFormatter.format(new Date(income.receivedAt))}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-4 md:justify-end">
                        <strong className="text-2xl font-semibold">{formatCurrency(income.amountCents)}</strong>
                        <form action={deleteIncome}>
                          <input name="incomeId" type="hidden" value={income.id} />
                          <Button aria-label={`Remover ${income.description}`} className="h-10 w-10 p-0" type="submit" variant="ghost">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </form>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </div>
        </div>

        <IncomeForm />
      </section>

      {incomes.length === 0 ? (
        <EmptyState
          className="mt-8"
          description="Depois que a primeira entrada for salva, o dashboard recalcula renda prevista, grana livre e proximos movimentos."
          eyebrow="Impacto no resumo"
          icon={Activity}
          title="Uma entrada muda o panorama do mes"
        />
      ) : null}
    </main>
  );
}
