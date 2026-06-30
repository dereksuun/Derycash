import { redirect } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  HeartPulse,
  PiggyBank,
  ReceiptText,
  ShieldCheck,
  WalletCards,
  type LucideIcon
} from "lucide-react";
import { auth } from "@/auth";
import { FlowPanel } from "@/components/app/flow-panel";
import { MetricCard } from "@/components/app/metric-card";
import { MetricGrid } from "@/components/app/metric-grid";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { BufunfometroGauge } from "@/components/dashboard/bufunfometro-gauge";
import { SpendingCategoryChart } from "@/components/charts/spending-category-chart";
import { MonthlyTimeline } from "@/components/dashboard/monthly-timeline";
import { EmptyState } from "@/components/feedback/empty-state";
import { CalculationBreakdownCard } from "@/components/help/calculation-breakdown-card";
import { HelpButton } from "@/components/help/help-button";
import {
  getDashboardInsight,
  getDashboardSummary,
  getDashboardTimeline,
  getTransactions,
  type DashboardInsight,
  type DashboardSummary
} from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";

const riskLabels: Record<DashboardSummary["creditCardRisk"], string> = {
  SAFE: "Baixo",
  ATTENTION: "Atencao",
  DANGEROUS: "Alto",
  CHAOTIC: "Critico"
};

const riskTones: Record<DashboardSummary["creditCardRisk"], "healthy" | "attention" | "danger"> = {
  SAFE: "healthy",
  ATTENTION: "attention",
  DANGEROUS: "danger",
  CHAOTIC: "danger"
};

const metricToneClasses = {
  primary: "border-primary/40 bg-primary/10 text-primary",
  secondary: "border-secondary/40 bg-secondary/10 text-secondary",
  accent: "border-accent/40 bg-accent/10 text-accent",
  danger: "border-destructive/40 bg-destructive/10 text-destructive",
  warning: "border-amber-400/40 bg-amber-400/10 text-amber-300"
};

function buildCategoryTotals(transactions: Awaited<ReturnType<typeof getTransactions>>) {
  const totals = new Map<string, number>();

  for (const transaction of transactions) {
    totals.set(transaction.category, (totals.get(transaction.category) ?? 0) + transaction.amountCents);
  }

  return Array.from(totals.entries())
    .map(([category, amountCents]) => ({ category, amountCents }))
    .sort((a, b) => b.amountCents - a.amountCents)
    .slice(0, 6);
}

function DashboardMetricCard({
  label,
  value,
  description,
  icon: Icon,
  tone,
  badge
}: {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: keyof typeof metricToneClasses;
  badge?: string;
}) {
  return (
    <article className="relative overflow-hidden rounded-lg border bg-card/80 p-5 shadow-xl shadow-black/10 transition-colors hover:border-primary/40">
      <div className={cn("absolute inset-y-0 left-0 w-1", metricToneClasses[tone])} />
      <div className="flex items-start gap-4">
        <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-md border", metricToneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-muted-foreground">{label}</p>
            {badge ? <StatusBadge tone={tone === "danger" ? "danger" : tone === "warning" ? "attention" : "info"}>{badge}</StatusBadge> : null}
          </div>
          <strong className="mt-2 block text-2xl font-semibold tracking-normal">{value}</strong>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
        </div>
      </div>
    </article>
  );
}

function DashboardInsightStrip({ insight, summary }: { insight: DashboardInsight | null; summary: DashboardSummary }) {
  const positivePoints = insight?.positivePoints.length ? insight.positivePoints : ["Contas em dia", "Boa margem livre este mes"];
  const attentionPoints = insight?.attentionPoints.length
    ? insight.attentionPoints
    : summary.creditCardRisk === "SAFE"
      ? ["Continue acompanhando a fatura"]
      : ["Fatura merece atencao"];
  const alerts = insight?.alerts.length ? insight.alerts : ["Nenhum alerta critico no momento. Continue assim!"];

  return (
    <section className="rounded-lg border bg-card/75 p-5">
      <div className="grid gap-5 2xl:grid-cols-[1.2fr_1fr_1fr_1fr_auto] 2xl:items-center">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
            <CalendarDays className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-normal">Resumo do mes</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {insight?.summary ?? "Voce ja consegue ver a grana livre real e os proximos movimentos do mes."}
            </p>
          </div>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Pontos positivos
          </p>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
            {positivePoints.slice(0, 2).map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <AlertTriangle className="h-4 w-4 text-amber-300" />
            Atencao
          </p>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
            {attentionPoints.slice(0, 2).map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <ShieldCheck className="h-4 w-4 text-destructive" />
            Alertas
          </p>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
            {alerts.slice(0, 2).map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        </div>

        <Button asChild variant="secondary">
          <a href="#calculo-grana-livre">Ver detalhes</a>
        </Button>
      </div>
    </section>
  );
}

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const [{ profile, summary }, transactions, timeline, insightResult] = await Promise.all([
    getDashboardSummary(session.user),
    getTransactions(session.user),
    getDashboardTimeline(session.user),
    getDashboardInsight(session.user).catch(() => ({ profile: null, insight: null }))
  ]);
  const insight = insightResult.insight;
  const categoryTotals = buildCategoryTotals(transactions);

  if (!summary) {
    return (
      <main className={surfaceClasses.page}>
        <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              <Activity className="h-4 w-4" />
              Resumo financeiro
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal">Resumo financeiro</h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Vamos montar seu perfil financeiro para calcular sua grana livre agora.
            </p>
          </div>
          <Button asChild>
            <a href="/onboarding">Configurar perfil financeiro</a>
          </Button>
        </header>

        <EmptyState
          className="mt-8"
          icon={PiggyBank}
          eyebrow="Perfil financeiro"
          title="Comece pelo onboarding"
          description="Depois de salvar renda, valor reservado e dias de pagamento, este painel passa a mostrar sua grana livre agora."
          action={
            <Button asChild>
              <a href="/onboarding">Configurar perfil financeiro</a>
            </Button>
          }
        />
      </main>
    );
  }

  const metricCards = [
    {
      label: "Grana livre agora",
      value: formatCurrency(summary.realFreeMoneyCents),
      description: `${Math.round((summary.realFreeMoneyCents / Math.max(summary.expectedIncomeCents, 1)) * 100)}% da renda livre.`,
      icon: WalletCards,
      tone: "primary" as const,
      badge: "Principal"
    },
    {
      label: "Renda prevista",
      value: formatCurrency(summary.expectedIncomeCents),
      description: "Mes atual.",
      icon: CircleDollarSign,
      tone: "secondary" as const
    },
    {
      label: "Contas pendentes",
      value: `${summary.pendingExpensesCount} boletos`,
      description: summary.pendingExpensesCount > 0 ? formatCurrency(summary.pendingExpensesCents) : "Tudo em dia.",
      icon: ReceiptText,
      tone: "accent" as const
    },
    {
      label: "Fatura atual",
      value: formatCurrency(summary.currentInvoiceCents),
      description: `${summary.futureInstallmentsCount} parcelas abertas.`,
      icon: CreditCard,
      tone: "danger" as const
    },
    {
      label: "Valor reservado",
      value: formatCurrency(summary.protectedGoalCents),
      description: "Meta do mes + reserva.",
      icon: ShieldCheck,
      tone: "accent" as const
    },
    {
      label: "Proxima entrada",
      value: `Dia ${summary.nextPayment.day}`,
      description: `${summary.nextPayment.label} - ${summary.nextPayment.percent}% da renda.`,
      icon: CalendarDays,
      tone: "primary" as const
    },
    {
      label: "Renda extra",
      value: formatCurrency(summary.extraIncomeCents),
      description: "Neste mes.",
      icon: CircleDollarSign,
      tone: "secondary" as const
    },
    {
      label: "Gastos avulsos",
      value: formatCurrency(summary.monthlyTransactionsCents),
      description: "Este mes.",
      icon: PiggyBank,
      tone: "warning" as const
    },
    {
      label: "Risco do mes",
      value: riskLabels[summary.creditCardRisk],
      description: riskLabels[summary.creditCardRisk] === "Baixo" ? "Situacao sob controle." : "Confira a fatura.",
      icon: HeartPulse,
      tone: summary.creditCardRisk === "SAFE" ? ("primary" as const) : ("danger" as const),
      badge: riskLabels[summary.creditCardRisk]
    }
  ];
  const freeMoneyRatio = summary.expectedIncomeCents > 0 ? summary.realFreeMoneyCents / summary.expectedIncomeCents : 0;
  const riskPenalty = summary.creditCardRisk === "SAFE" ? 0 : summary.creditCardRisk === "ATTENTION" ? 8 : summary.creditCardRisk === "DANGEROUS" ? 18 : 28;
  const derycashScore = Math.max(0, Math.min(100, Math.round(55 + freeMoneyRatio * 55 - riskPenalty)));
  const projectedFreeCashCents =
    summary.expectedIncomeCents - summary.pendingExpensesCents - summary.currentInvoiceCents - summary.monthlyTransactionsCents;
  const flowMax = Math.max(
    summary.expectedIncomeCents,
    summary.pendingExpensesCents,
    summary.currentInvoiceCents,
    summary.monthlyTransactionsCents,
    summary.protectedGoalCents,
    1
  );
  const flowItems = [
    {
      label: "Entradas previstas",
      value: formatCurrency(summary.expectedIncomeCents),
      percent: (summary.expectedIncomeCents / flowMax) * 100,
      tone: "primary" as const
    },
    {
      label: "Contas pendentes",
      value: formatCurrency(summary.pendingExpensesCents),
      percent: (summary.pendingExpensesCents / flowMax) * 100,
      tone: "danger" as const
    },
    {
      label: "Fatura atual",
      value: formatCurrency(summary.currentInvoiceCents),
      percent: (summary.currentInvoiceCents / flowMax) * 100,
      tone: "warning" as const
    },
    {
      label: "Gastos avulsos",
      value: formatCurrency(summary.monthlyTransactionsCents),
      percent: (summary.monthlyTransactionsCents / flowMax) * 100,
      tone: "secondary" as const
    },
    {
      label: "Valor reservado",
      value: formatCurrency(summary.protectedGoalCents),
      percent: (summary.protectedGoalCents / flowMax) * 100,
      tone: "accent" as const
    }
  ];

  return (
    <main className={surfaceClasses.page}>
      <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <Activity className="h-4 w-4" />
            Resumo financeiro
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-normal">Resumo financeiro</h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Veja sua saude financeira e tome decisoes com mais confianca.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <HelpButton label="Como usar" />
          <Button asChild>
            <a href="/gastos">
              <PiggyBank className="h-4 w-4" />
              Registrar gasto
            </a>
          </Button>
        </div>
      </header>

      <MetricGrid columns={3} className="mt-8">
        <MetricCard
          label="Score Derycash"
          value={derycashScore}
          description={derycashScore >= 80 ? "Mes com boa margem de decisao." : derycashScore >= 55 ? "Mes exige acompanhamento." : "Mes apertado para novas escolhas."}
          tone={derycashScore >= 80 ? "healthy" : derycashScore >= 55 ? "attention" : "danger"}
          badge={riskLabels[summary.creditCardRisk]}
          emphasis="strong"
        />
        <MetricCard
          label="Previsao do mes"
          value={formatCurrency(projectedFreeCashCents)}
          description="Saldo antes de separar reserva e metas."
          tone={projectedFreeCashCents >= 0 ? "info" : "danger"}
        />
        <MetricCard
          label="Caixa livre"
          value={formatCurrency(summary.realFreeMoneyCents)}
          description="Depois de contas, fatura, gastos e valor reservado."
          tone={summary.realFreeMoneyCents >= 0 ? "healthy" : "danger"}
        />
      </MetricGrid>

      <section className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(24rem,0.75fr)]">
        <FlowPanel eyebrow="Analise do periodo" title="Fluxo do mes" items={flowItems} />
        <DashboardInsightStrip insight={insight} summary={summary} />
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.slice(1, 5).map((card) => (
          <DashboardMetricCard key={card.label} {...card} />
        ))}
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.slice(5).map((card) => (
          <DashboardMetricCard key={card.label} {...card} />
        ))}
      </section>

      <div className="mt-6">
        <BufunfometroGauge
          expectedIncomeCents={summary.expectedIncomeCents}
          freeMoneyCents={summary.realFreeMoneyCents}
          risk={summary.creditCardRisk}
        />
      </div>

      <div className="mt-6" id="calculo-grana-livre">
        <CalculationBreakdownCard
          title="Entender calculo da grana livre agora"
          description="Esse resumo mostra de onde veio o valor principal do dashboard."
          items={[
            { label: "Renda prevista do mes", value: formatCurrency(summary.expectedIncomeCents), operation: "+" },
            { label: "Contas pendentes", value: formatCurrency(summary.pendingExpensesCents), operation: "-" },
            { label: "Fatura atual", value: formatCurrency(summary.currentInvoiceCents), operation: "-" },
            { label: "Gastos avulsos", value: formatCurrency(summary.monthlyTransactionsCents), operation: "-" },
            { label: "Valor reservado", value: formatCurrency(summary.protectedGoalCents), operation: "-" },
            { label: "Grana livre agora", value: formatCurrency(summary.realFreeMoneyCents), operation: "=" }
          ]}
          footer="O valor reservado junta meta do mes e reserva de imprevistos para evitar que essa grana vire gasto sem querer."
        />
      </div>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_34rem]">
        <SectionCard
          title="Gastos por categoria"
          description={`Total gasto no mes: ${formatCurrency(summary.monthlyTransactionsCents)}.`}
          action={
            <Button asChild variant="ghost">
              <a href="/gastos">
                Ver analise completa
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          }
        >
          <SpendingCategoryChart data={categoryTotals} />
        </SectionCard>

        <MonthlyTimeline events={timeline.events} />
      </section>

      {profile ? null : (
        <EmptyState
          className="mt-8"
          icon={PiggyBank}
          eyebrow="Perfil financeiro"
          title="Perfil incompleto"
          description="Revise o onboarding para deixar os calculos mais precisos."
          action={
            <Button asChild>
              <a href="/onboarding">Editar perfil financeiro</a>
            </Button>
          }
        />
      )}
    </main>
  );
}
