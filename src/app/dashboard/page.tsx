import { redirect } from "next/navigation";
import { PiggyBank } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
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
  type DashboardSummary
} from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";

const riskLabels: Record<DashboardSummary["creditCardRisk"], string> = {
  SAFE: "Seguro",
  ATTENTION: "Atencao",
  DANGEROUS: "Perigoso",
  CHAOTIC: "Sobrevivencia"
};

const riskTones: Record<DashboardSummary["creditCardRisk"], "healthy" | "attention" | "danger"> = {
  SAFE: "healthy",
  ATTENTION: "attention",
  DANGEROUS: "danger",
  CHAOTIC: "danger"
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
  const primaryCards = summary
    ? [
        {
          label: "Grana livre agora",
          value: formatCurrency(summary.realFreeMoneyCents),
          description: "O dinheiro que sobra depois de contas, fatura, gastos e valores reservados.",
          tone: "healthy" as const,
          badge: "Principal"
        },
        {
          label: "Renda prevista",
          value: formatCurrency(summary.expectedIncomeCents),
          description: "Renda mensal mais entradas extras registradas neste mes."
        },
        {
          label: "Contas pendentes",
          value: `${summary.pendingExpensesCount} boletos`,
          description: formatCurrency(summary.pendingExpensesCents)
        },
        {
          label: "Fatura atual",
          value: formatCurrency(summary.currentInvoiceCents),
          description: `${summary.futureInstallmentsCount} parcelas abertas neste mes.`
        }
      ]
    : [
        { label: "Grana livre agora", value: "Aguardando perfil", description: "Configure o onboarding para liberar o calculo." },
        { label: "Renda prevista", value: "Sem perfil", description: "Informe quanto entra por mes." },
        { label: "Contas pendentes", value: "Sem dados", description: "Cadastre contas para acompanhar compromissos." },
        { label: "Fatura atual", value: "Sem dados", description: "Cadastre cartoes e compras para ver a fatura." }
      ];
  const secondaryCards = summary
    ? [
        {
          label: "Valor reservado",
          value: formatCurrency(summary.protectedGoalCents),
          description: "Meta do mes + reserva de imprevistos."
        },
        {
          label: "Proxima entrada",
          value: `Dia ${summary.nextPayment.day}`,
          description: `${summary.nextPayment.label} (${summary.nextPayment.percent}% da renda).`
        },
        {
          label: "Renda extra",
          value: formatCurrency(summary.extraIncomeCents),
          description: "Entradas registradas fora da renda principal."
        },
        {
          label: "Gastos avulsos",
          value: formatCurrency(summary.monthlyTransactionsCents),
          description: "Despesas do dia a dia registradas neste mes."
        },
        {
          label: "Risco do mes",
          value: riskLabels[summary.creditCardRisk],
          description: "Leitura do impacto da fatura na renda.",
          tone: riskTones[summary.creditCardRisk],
          badge: "Status"
        }
      ]
    : [];

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-5 py-6 md:px-8 md:py-8">
      <PageHeader
        eyebrow="Meu Derycash"
        title="Resumo do mes"
        description={
          profile
            ? `Ola, ${session.user.name ?? session.user.email ?? "usuario"}. Sua leitura financeira ja esta carregada.`
            : "Vamos montar seu perfil financeiro para calcular sua grana livre agora."
        }
        helpAction={<HelpButton label="Como usar" />}
        action={
          <Button asChild>
            <a href="/onboarding">{profile ? "Editar perfil" : "Configurar onboarding"}</a>
          </Button>
        }
      />

      {summary ? (
        <div className="mt-8">
          <BufunfometroGauge
            expectedIncomeCents={summary.expectedIncomeCents}
            freeMoneyCents={summary.realFreeMoneyCents}
            risk={summary.creditCardRisk}
          />
        </div>
      ) : null}

      {insight ? (
        <SectionCard
          className="mt-6"
          eyebrow="Resumo inteligente"
          title="Resumo do mes"
          action={<StatusBadge tone="info">{insight.generatedBy}</StatusBadge>}
        >
          <p className="mt-4 text-muted-foreground">{insight.summary}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <strong className="text-sm">Pontos bons</strong>
              <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                {insight.positivePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong className="text-sm">Atencao</strong>
              <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                {insight.attentionPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong className="text-sm">Alertas</strong>
              <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                {(insight.alerts.length > 0 ? insight.alerts : ["Nenhum alerta critico pelas regras atuais."]).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>
      ) : null}

      <section className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {primaryCards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </section>

      {summary ? (
        <>
          <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {secondaryCards.map((card) => (
              <MetricCard key={card.label} {...card} />
            ))}
          </section>

          <div className="mt-8">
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

          <section className="mt-8">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_28rem]">
              <div>
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-secondary">Raio-X da grana</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-normal">Gastos por categoria</h2>
                  </div>
                  <Button asChild variant="secondary">
                    <a href="/gastos">Registrar gasto</a>
                  </Button>
                </div>
                <SpendingCategoryChart data={categoryTotals} />
              </div>
              <MonthlyTimeline events={timeline.events} />
            </div>
          </section>
        </>
      ) : (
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
      )}
    </main>
  );
}
