import { redirect } from "next/navigation";
import { BarChart3, CalendarDays, Download, FileText, Goal, TrendingDown, TrendingUp } from "lucide-react";
import { auth } from "@/auth";
import { FlowPanel } from "@/components/app/flow-panel";
import { MetricCard } from "@/components/app/metric-card";
import { MetricGrid } from "@/components/app/metric-grid";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { getFinancialReport, getReportExportPath, type FinancialReportPeriodInput } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parsePeriod(searchParams: SearchParams | undefined): Required<Pick<FinancialReportPeriodInput, "period" | "year">> & Pick<FinancialReportPeriodInput, "month"> {
  const now = new Date();
  const period = single(searchParams?.period) === "month" ? "month" : "year";
  const year = Number.parseInt(single(searchParams?.year) ?? "", 10);
  const month = Number.parseInt(single(searchParams?.month) ?? "", 10);

  return {
    period,
    year: Number.isFinite(year) ? year : now.getFullYear(),
    month: period === "month" && Number.isFinite(month) ? month : now.getMonth() + 1
  };
}

function periodHref(input: FinancialReportPeriodInput) {
  const params = new URLSearchParams();
  params.set("period", input.period ?? "year");
  params.set("year", String(input.year ?? new Date().getFullYear()));

  if (input.period === "month") {
    params.set("month", String(input.month ?? new Date().getMonth() + 1));
  }

  return `/relatorios?${params.toString()}`;
}

function maxAmount(items: Array<{ amountCents: number }>) {
  return Math.max(...items.map((item) => item.amountCents), 1);
}

function SimpleRows({
  rows,
  empty
}: {
  rows: Array<{ label: string; detail: string; value: string; tone?: "positive" | "negative" | "neutral" }>;
  empty: string;
}) {
  if (rows.length === 0) {
    return <p className="rounded-md border border-dashed bg-background/45 p-4 text-sm text-muted-foreground">{empty}</p>;
  }

  return (
    <div className="grid gap-2">
      {rows.map((row) => (
        <div key={`${row.label}-${row.value}`} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-md bg-background/55 p-3">
          <div className="min-w-0">
            <strong className="block truncate text-sm">{row.label}</strong>
            <span className="text-xs text-muted-foreground">{row.detail}</span>
          </div>
          <strong
            className={cn(
              "text-sm",
              row.tone === "positive" && "text-primary",
              row.tone === "negative" && "text-destructive",
              row.tone === "neutral" && "text-muted-foreground"
            )}
          >
            {row.value}
          </strong>
        </div>
      ))}
    </div>
  );
}

export default async function RelatoriosPage({ searchParams }: { searchParams?: Promise<SearchParams> }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const params = await searchParams;
  const period = parsePeriod(params);
  const report = await getFinancialReport(session.user, period);
  const incomeMax = maxAmount(report.incomeCategories);
  const expenseMax = maxAmount(report.expenseCategories);
  const flowMax = Math.max(
    ...report.monthlyFlow.map((item) => Math.max(item.incomeCents, item.expenseCents, Math.abs(item.netCents))),
    1
  );

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Relatorios"
        title="Analise financeira"
        description={`Veja a composicao de ${report.period.label} e exporte um PDF com os principais dados.`}
        action={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant={period.period === "year" ? "default" : "secondary"}>
              <a href={periodHref({ period: "year", year: period.year })}>
                <CalendarDays className="h-4 w-4" />
                Ano inteiro
              </a>
            </Button>
            <Button asChild variant={period.period === "month" ? "default" : "secondary"}>
              <a href={periodHref({ period: "month", year: period.year, month: period.month })}>
                <CalendarDays className="h-4 w-4" />
                Mes atual
              </a>
            </Button>
            <Button asChild>
              <a href={getReportExportPath(period)}>
                <Download className="h-4 w-4" />
                Exportar PDF
              </a>
            </Button>
          </div>
        }
      />

      <MetricGrid columns={4} className="mt-8">
        <MetricCard label="Receita bruta" value={formatCurrency(report.summary.grossIncomeCents)} description="Entradas previstas e registradas." tone="healthy" emphasis="strong" />
        <MetricCard label="Despesa geral" value={formatCurrency(report.summary.generalExpenseCents)} description="Saidas, metas e investimentos." tone="danger" />
        <MetricCard label="Saldo liquido" value={formatCurrency(report.summary.netBalanceCents)} description="Resultado do periodo." tone={report.summary.netBalanceCents >= 0 ? "info" : "danger"} />
        <MetricCard label="Investimentos" value={formatCurrency(report.summary.investedCents)} description="Aportes registrados no periodo." tone="info" />
      </MetricGrid>

      <MetricGrid columns={3} className="mt-4">
        <MetricCard label="Taxa de poupanca" value={`${report.summary.savingsRatePercent}%`} description="Quanto do periodo sobrou depois das saidas." tone={report.summary.savingsRatePercent >= 20 ? "healthy" : "attention"} />
        <MetricCard label="Progresso das metas" value={`${report.summary.averageGoalProgressPercent}%`} description="Media das metas cadastradas." tone="info" />
        <MetricCard label="Periodo" value={report.period.label} description="Filtro aplicado ao relatorio." tone="neutral" />
      </MetricGrid>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(22rem,0.65fr)]">
        <FlowPanel
          eyebrow="Fluxo"
          title="Movimento do periodo"
          items={report.monthlyFlow.map((item) => ({
            label: item.label,
            value: formatCurrency(item.netCents),
            percent: (Math.max(item.incomeCents, item.expenseCents, Math.abs(item.netCents)) / flowMax) * 100,
            tone: item.netCents >= 0 ? "primary" : "danger"
          }))}
        />

        <SectionCard title="PDF Derycash" description="O arquivo usa os mesmos dados desta pagina. Ajustes finos de nomes podem vir depois de testar o fluxo.">
          <Button asChild className="w-full">
            <a href={getReportExportPath(period)}>
              <FileText className="h-4 w-4" />
              Baixar relatorio
            </a>
          </Button>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            A primeira versao prioriza o fluxo funcionando. Depois podemos lapidar capa, tabelas e nomes do PDF.
          </p>
        </SectionCard>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <FlowPanel
          eyebrow="Receitas"
          title="Distribuicao por entrada"
          items={report.incomeCategories.map((item) => ({
            label: item.category,
            value: formatCurrency(item.amountCents),
            percent: (item.amountCents / incomeMax) * 100,
            tone: "primary"
          }))}
        />
        <FlowPanel
          eyebrow="Despesas"
          title="Distribuicao por saida"
          items={report.expenseCategories.map((item) => ({
            label: item.category,
            value: formatCurrency(item.amountCents),
            percent: (item.amountCents / expenseMax) * 100,
            tone: item.category === "Investimentos" || item.category === "Metas" ? "accent" : "danger"
          }))}
        />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <SectionCard title="Maiores receitas" description="Entradas que mais pesaram no periodo.">
          <SimpleRows
            empty="Sem receitas registradas para este periodo."
            rows={report.topIncomes.map((item) => ({
              label: item.description,
              detail: `${item.category} - ${item.date}`,
              value: formatCurrency(item.amountCents),
              tone: "positive"
            }))}
          />
        </SectionCard>

        <SectionCard title="Maiores saidas" description="Despesas, investimentos e metas que mais pesaram.">
          <SimpleRows
            empty="Sem saidas registradas para este periodo."
            rows={report.topExpenses.map((item) => ({
              label: item.description,
              detail: `${item.category} - ${item.date}`,
              value: formatCurrency(item.amountCents),
              tone: "negative"
            }))}
          />
        </SectionCard>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(22rem,0.8fr)]">
        <SectionCard title="Metas no relatorio" description="Progresso atual dos objetivos cadastrados.">
          {report.goals.length > 0 ? (
            <SimpleRows
              empty="Sem metas cadastradas."
              rows={report.goals.map((goal) => ({
                label: goal.name,
                detail: `${formatCurrency(goal.currentCents)} de ${formatCurrency(goal.targetAmountCents)}`,
                value: `${goal.progressPercent}%`,
                tone: "neutral"
              }))}
            />
          ) : (
            <EmptyState
              icon={Goal}
              eyebrow="Metas"
              title="Nenhuma meta entrou no relatorio"
              description="Quando voce criar cofrinhos, o progresso aparece aqui e tambem no PDF."
            />
          )}
        </SectionCard>

        <SectionCard title="Pendencias" description="Contas e faturas abertas no periodo.">
          <SimpleRows
            empty="Sem pendencias abertas para este periodo."
            rows={report.debts.map((debt) => ({
              label: debt.name,
              detail: debt.type,
              value: formatCurrency(debt.balanceCents),
              tone: "negative"
            }))}
          />
        </SectionCard>
      </section>

      <section className="mt-6 grid gap-4 rounded-lg border bg-card/75 p-5 md:grid-cols-3">
        <div className="flex items-start gap-3">
          <TrendingUp className="mt-1 h-5 w-5 text-primary" />
          <p className="text-sm leading-6 text-muted-foreground">Receitas e saidas usam a mesma base do backend para evitar numeros soltos.</p>
        </div>
        <div className="flex items-start gap-3">
          <TrendingDown className="mt-1 h-5 w-5 text-destructive" />
          <p className="text-sm leading-6 text-muted-foreground">Investimentos e metas aparecem como saidas planejadas, nao como gastos comuns.</p>
        </div>
        <div className="flex items-start gap-3">
          <BarChart3 className="mt-1 h-5 w-5 text-secondary" />
          <p className="text-sm leading-6 text-muted-foreground">Depois de validar o modelo rodando, refinamos nomes, filtros e composicao do PDF.</p>
        </div>
      </section>
    </main>
  );
}
