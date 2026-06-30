import { redirect } from "next/navigation";
import {
  BarChart3,
  Brain,
  BriefcaseBusiness,
  FileUp,
  Info,
  LineChart,
  PieChart,
  Search,
  ShieldCheck,
  TrendingUp,
  Upload,
  WalletCards,
  type LucideIcon
} from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import {
  analyzeInvestment,
  getInvestmentMarketSnapshot,
  getInvestmentPortfolio,
  simulateInvestment,
  type InvestmentMarketSnapshot,
  type InvestmentSimulation
} from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { createInvestmentMovement } from "./actions";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type InvestmentTab = "portfolio" | "analysis" | "simulation" | "import";

const investmentTabs: Array<{ id: InvestmentTab; label: string; href: string; icon: LucideIcon }> = [
  { id: "portfolio", label: "Carteira", href: "/investimentos?tab=portfolio", icon: BriefcaseBusiness },
  { id: "analysis", label: "Analisar ativo", href: "/investimentos?tab=analysis", icon: Search },
  { id: "simulation", label: "Simular rendimento", href: "/investimentos?tab=simulation", icon: TrendingUp },
  { id: "import", label: "Importar extrato", href: "/investimentos?tab=import", icon: Upload }
];

const inputClassName = cn(
  "h-11 w-full rounded-md border bg-background/80 px-3 text-sm text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

const riskLabel = {
  low: "Baixo",
  medium: "Moderado",
  high: "Alto"
};

function reaisToCents(value: string | undefined) {
  const normalized = String(value ?? "0")
    .replace(/[^\d,.-]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  return Math.round(Number(normalized) * 100);
}

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function optionalNumberParam(value: string | string[] | undefined) {
  const raw = firstParam(value);
  if (!raw) return undefined;
  const parsed = Number(raw.replace(/[^\d,.-]/g, "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}

function hasDefinedNumber(values: Array<number | undefined>) {
  return values.some((value) => typeof value === "number" && Number.isFinite(value));
}

function formatAssetPrice(value: number | undefined, currency = "BRL") {
  if (typeof value !== "number" || !Number.isFinite(value)) return "Sem dado";

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency
  }).format(value);
}

function formatPercent(value: number | undefined) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "Sem dado";
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`;
}

function isInvestmentTab(value: string | undefined): value is InvestmentTab {
  return value === "portfolio" || value === "analysis" || value === "simulation" || value === "import";
}

function getActiveTab(params: Record<string, string | string[] | undefined>) {
  const requestedTab = firstParam(params.tab);
  if (isInvestmentTab(requestedTab)) return requestedTab;
  if (firstParam(params.ticker)) return "analysis";
  return "simulation";
}

function InvestmentTabNav({ activeTab }: { activeTab: InvestmentTab }) {
  return (
    <nav className="mt-6 flex gap-1 overflow-x-auto rounded-lg border bg-card/70 p-1" aria-label="Secoes de investimentos">
      {investmentTabs.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <a
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-md px-4 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              isActive && "bg-primary/10 text-primary shadow-inner shadow-primary/10"
            )}
            href={tab.href}
            key={tab.id}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </a>
        );
      })}
    </nav>
  );
}

function ProjectionChart({ simulation }: { simulation: InvestmentSimulation }) {
  const chartPoints = [{ month: 0, balanceCents: reaisToCents("1000,00") }, ...simulation.timeline];
  const maxBalance = Math.max(...chartPoints.map((point) => point.balanceCents), simulation.investedCents, 1);
  const width = 720;
  const height = 260;
  const padding = 34;
  const availableWidth = width - padding * 2;
  const availableHeight = height - padding * 2;
  const lastIndex = Math.max(chartPoints.length - 1, 1);
  const finalInvested = simulation.investedCents;
  const finalAmount = simulation.finalAmountCents;

  function pointToSvg(point: { balanceCents: number }, index: number) {
    const x = padding + (index / lastIndex) * availableWidth;
    const y = height - padding - (point.balanceCents / maxBalance) * availableHeight;
    return `${x},${y}`;
  }

  const finalLine = chartPoints.map(pointToSvg).join(" ");
  const investedLine = chartPoints
    .map((_, index) => {
      const x = padding + (index / lastIndex) * availableWidth;
      const investedAtPoint = finalInvested * (index / lastIndex);
      const y = height - padding - (investedAtPoint / maxBalance) * availableHeight;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-lg border bg-background/40 p-4">
      <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-8 rounded-full border-t border-dashed border-secondary" />
          Valor total investido
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-8 rounded-full bg-primary" />
          Valor final estimado
        </span>
      </div>
      <svg className="h-auto w-full" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Grafico de projecao">
        <defs>
          <linearGradient id="projection-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary) / 0.35)" />
            <stop offset="100%" stopColor="hsl(var(--primary) / 0.02)" />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
          const y = padding + tick * availableHeight;
          return <line key={tick} x1={padding} x2={width - padding} y1={y} y2={y} stroke="hsl(var(--border))" strokeDasharray="4 6" />;
        })}
        <polyline points={`${padding},${height - padding} ${finalLine} ${width - padding},${height - padding}`} fill="url(#projection-fill)" />
        <polyline points={investedLine} fill="none" stroke="hsl(var(--secondary))" strokeDasharray="8 8" strokeWidth="3" />
        <polyline points={finalLine} fill="none" stroke="hsl(var(--primary))" strokeLinecap="round" strokeWidth="4" />
        <circle cx={width - padding} cy={height - padding - (finalAmount / maxBalance) * availableHeight} fill="hsl(var(--primary))" r="5" />
      </svg>
    </div>
  );
}

function SimulationTab({
  initialAmount,
  monthlyContribution,
  months,
  annualRatePercent,
  simulation
}: {
  initialAmount: string;
  monthlyContribution: string;
  months: number;
  annualRatePercent: number;
  simulation: InvestmentSimulation | null;
}) {
  return (
    <section className="grid gap-5 lg:grid-cols-[25rem_minmax(0,1fr)]">
      <SectionCard
        title="Simular rendimento"
        description="Projete seus investimentos e visualize o potencial dos seus aportes."
        action={<LineChart aria-hidden="true" className="h-5 w-5 text-primary" />}
      >
        <form className="grid gap-4">
          <input name="tab" type="hidden" value="simulation" />
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Valor inicial</span>
            <input className={inputClassName} defaultValue={initialAmount} name="initialAmount" type="text" />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Aporte mensal</span>
            <input className={inputClassName} defaultValue={monthlyContribution} name="monthlyContribution" type="text" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Prazo em meses</span>
              <input className={inputClassName} defaultValue={months} max={600} min={1} name="months" type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Taxa anual %</span>
              <input className={inputClassName} defaultValue={annualRatePercent} max={100} min={0} name="annualRatePercent" step="0.1" type="number" />
            </label>
          </div>
          <Button type="submit">
            Simular
            <TrendingUp className="h-4 w-4" />
          </Button>
        </form>
      </SectionCard>

      {simulation ? (
        <SectionCard
          title="Resultado da simulacao"
          description="Resultados passados nao garantem resultados futuros."
          action={<StatusBadge tone="info">Grafico</StatusBadge>}
        >
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard
              label="Total aportado"
              value={formatCurrency(simulation.investedCents)}
              description="Valor total investido."
              tone="info"
            />
            <MetricCard
              label="Rendimento estimado"
              value={formatCurrency(simulation.earningsCents)}
              description={`${Math.round((simulation.earningsCents / Math.max(simulation.investedCents, 1)) * 100)}% do total aportado.`}
              tone="healthy"
            />
            <MetricCard
              label="Valor final estimado"
              value={formatCurrency(simulation.finalAmountCents)}
              description="Total acumulado ao fim do prazo."
              tone="info"
            />
          </div>
          <div className="mt-5">
            <ProjectionChart simulation={simulation} />
          </div>
          <p className="mt-4 flex gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            Esta e uma simulacao. Resultados passados nao garantem resultados futuros.
          </p>
        </SectionCard>
      ) : (
        <EmptyState
          icon={TrendingUp}
          eyebrow="Simulacao"
          title="Plante a grana no papel primeiro"
          description="Rode cenarios com taxas estimadas e compare prazo, liquidez, risco e custos antes de estudar produtos reais."
        />
      )}
    </section>
  );
}

function MarketSnapshotPanel({ snapshot }: { snapshot: InvestmentMarketSnapshot | null }) {
  if (!snapshot) {
    return (
      <div className="rounded-md border bg-background/60 p-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Dados publicos</p>
            <strong className="mt-1 block text-foreground">Aguardando ticker</strong>
          </div>
          <StatusBadge tone="info">brapi + GDELT</StatusBadge>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border bg-background/60 p-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Dados publicos</p>
          <strong className="mt-1 block truncate text-foreground">{snapshot.name ?? snapshot.ticker}</strong>
        </div>
        <StatusBadge tone={snapshot.marketData ? "healthy" : "attention"}>
          {snapshot.marketData ? "Cotacao encontrada" : "Sem cotacao"}
        </StatusBadge>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Preco</p>
          <strong>{formatAssetPrice(snapshot.marketData?.price, snapshot.currency)}</strong>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Hoje</p>
          <strong>{formatPercent(snapshot.marketData?.dailyChangePercent)}</strong>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Noticias</p>
          <strong>{snapshot.news.length}</strong>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {snapshot.sources.map((source) => (
          <StatusBadge key={`${source.name}-${source.kind}`} tone={source.status === "ok" ? "healthy" : "attention"}>
            {source.name}
          </StatusBadge>
        ))}
      </div>

      {snapshot.warnings.length ? (
        <div className="mt-3 grid gap-2 text-xs text-muted-foreground">
          {snapshot.warnings.slice(0, 2).map((warning) => (
            <p key={warning}>{warning}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function AnalysisTab({
  ticker,
  dailyChangePercent,
  change7dPercent,
  change30dPercent,
  dividendYield,
  pl,
  roe,
  initialAmount,
  monthlyContribution,
  months,
  annualRatePercent,
  snapshot,
  intelligence
}: {
  ticker: string;
  dailyChangePercent?: number;
  change7dPercent?: number;
  change30dPercent?: number;
  dividendYield?: number;
  pl?: number;
  roe?: number;
  initialAmount: string;
  monthlyContribution: string;
  months: number;
  annualRatePercent: number;
  snapshot: InvestmentMarketSnapshot | null;
  intelligence: Awaited<ReturnType<typeof analyzeInvestment>> | null;
}) {
  return (
    <section className="grid gap-5 lg:grid-cols-[25rem_minmax(0,1fr)]">
      <SectionCard
        title="Analisar ativo"
        description="Digite um ticker e receba uma leitura com os principais indicadores."
        action={<Brain aria-hidden="true" className="h-5 w-5 text-primary" />}
      >
        <form className="grid gap-4">
          <input name="tab" type="hidden" value="analysis" />
          <input name="initialAmount" type="hidden" value={initialAmount} />
          <input name="monthlyContribution" type="hidden" value={monthlyContribution} />
          <input name="months" type="hidden" value={months} />
          <input name="annualRatePercent" type="hidden" value={annualRatePercent} />
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Ticker</span>
            <input className={inputClassName} defaultValue={ticker} name="ticker" placeholder="PETR4" type="text" />
          </label>
          <MarketSnapshotPanel snapshot={snapshot} />
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Hoje %</span>
              <input className={inputClassName} defaultValue={dailyChangePercent ?? ""} name="dailyChangePercent" step="0.1" type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">7 dias %</span>
              <input className={inputClassName} defaultValue={change7dPercent ?? ""} name="change7dPercent" step="0.1" type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">30 dias %</span>
              <input className={inputClassName} defaultValue={change30dPercent ?? ""} name="change30dPercent" step="0.1" type="number" />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Dividend yield %</span>
              <input className={inputClassName} defaultValue={dividendYield ?? ""} name="dividendYield" step="0.1" type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">P/L</span>
              <input className={inputClassName} defaultValue={pl ?? ""} name="pl" step="0.1" type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">ROE %</span>
              <input className={inputClassName} defaultValue={roe ?? ""} name="roe" step="0.1" type="number" />
            </label>
          </div>
          <Button type="submit">
            Analisar
            <Search className="h-4 w-4" />
          </Button>
        </form>
      </SectionCard>

      {intelligence ? (
        <section className="grid gap-4">
          <article className="rounded-lg border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-muted-foreground">{ticker}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal">Resumo da analise</h2>
              </div>
              <StatusBadge tone="healthy">
                {intelligence.analysis.opportunityLevel === "high"
                  ? "Visao positiva"
                  : intelligence.analysis.opportunityLevel === "moderate"
                    ? "Visao moderada"
                    : "Visao cautelosa"}
              </StatusBadge>
            </div>
            <p className="mt-4 text-muted-foreground">{intelligence.analysis.summary}</p>
          </article>

          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard label="Tendencia" value={`${intelligence.internalIndexes.trendScore}/100`} description={intelligence.analysis.trendExplanation} tone="info" />
            <MetricCard label="Risco" value={`${intelligence.internalIndexes.riskScore}/100`} description={intelligence.analysis.riskExplanation} tone="attention" />
            <MetricCard
              label="Atratividade"
              value={`${intelligence.internalIndexes.attractivenessScore}/100`}
              description="Indice calculado pelo backend e explicado pela IA."
              tone="healthy"
            />
          </div>

          {intelligence.analysis.newsAnalysis.length ? (
            <article className="rounded-lg border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Noticias usadas</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-normal">Leitura de contexto</h2>
                </div>
                <StatusBadge tone="info">{intelligence.analysis.newsAnalysis.length} itens</StatusBadge>
              </div>
              <div className="mt-4 grid gap-3">
                {intelligence.analysis.newsAnalysis.slice(0, 4).map((item) => (
                  <div className="rounded-md border bg-background/60 p-3" key={item.title}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm">{item.title}</strong>
                      <StatusBadge tone={item.impact === "risk" || item.impact === "negative" ? "attention" : "info"}>
                        {item.impact}
                      </StatusBadge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.reason}</p>
                  </div>
                ))}
              </div>
            </article>
          ) : null}
        </section>
      ) : (
        <EmptyState
          icon={Brain}
          eyebrow="Investment Intelligence"
          title="Digite um ticker para gerar leitura"
          description="Quando a NVIDIA estiver configurada, a resposta vem da IA validada por schema. Sem chave, o backend usa fallback educativo e seguro."
        />
      )}
    </section>
  );
}

export default async function InvestimentosPage({ searchParams }: PageProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const params = (await searchParams) ?? {};
  const activeTab = getActiveTab(params);
  const initialAmount = firstParam(params.initialAmount) ?? "R$ 1.000,00";
  const monthlyContribution = firstParam(params.monthlyContribution) ?? "R$ 300,00";
  const months = Number(firstParam(params.months) ?? 120);
  const annualRatePercent = Number(firstParam(params.annualRatePercent) ?? 10);
  const ticker = String(firstParam(params.ticker) ?? "").trim().toUpperCase();
  const dailyChangePercent = optionalNumberParam(params.dailyChangePercent);
  const change7dPercent = optionalNumberParam(params.change7dPercent);
  const change30dPercent = optionalNumberParam(params.change30dPercent);
  const dividendYield = optionalNumberParam(params.dividendYield);
  const pl = optionalNumberParam(params.pl);
  const roe = optionalNumberParam(params.roe);
  const portfolio = await getInvestmentPortfolio(session.user).catch(() => null);
  const simulation =
    activeTab === "simulation"
      ? await simulateInvestment(session.user, {
          initialAmountCents: reaisToCents(initialAmount),
          monthlyContributionCents: reaisToCents(monthlyContribution),
          months: Number.isFinite(months) ? months : 120,
          annualRatePercent: Number.isFinite(annualRatePercent) ? annualRatePercent : 10
        }).catch(() => null)
      : null;
  const marketSnapshot =
    activeTab === "analysis" && ticker.length >= 3
      ? await getInvestmentMarketSnapshot(session.user, ticker).catch(() => null)
      : null;
  const marketDataInput = {
    price: marketSnapshot?.marketData?.price,
    dailyChangePercent: dailyChangePercent ?? marketSnapshot?.marketData?.dailyChangePercent,
    change7dPercent,
    change30dPercent
  };
  const fundamentalsInput = {
    dividendYield: dividendYield ?? marketSnapshot?.fundamentals?.dividendYield,
    pl: pl ?? marketSnapshot?.fundamentals?.pl,
    roe: roe ?? marketSnapshot?.fundamentals?.roe
  };
  const intelligence =
    activeTab === "analysis" && ticker.length >= 3
      ? await analyzeInvestment(session.user, {
          ticker,
          marketData: hasDefinedNumber(Object.values(marketDataInput)) ? marketDataInput : undefined,
          fundamentals: hasDefinedNumber(Object.values(fundamentalsInput)) ? fundamentalsInput : undefined,
          news: marketSnapshot?.news.slice(0, 8).map((item) => ({
            title: item.title,
            source: item.source,
            publishedAt: item.publishedAt
          })) ?? []
        }).catch(() => null)
      : null;
  const investedCents = portfolio?.positions.reduce((total, position) => total + position.investedCents, 0) ?? 0;
  const positionsCount = portfolio?.positions.length ?? 0;
  const importsCount = portfolio?.imports.length ?? 0;
  const topRisk = intelligence ? riskLabel[intelligence.internalIndexes.labels.risk] : "Educativo";

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Investimentos"
        title="Invista melhor, com clareza e estrategia"
        description="Carteira, analise, simulacao e importacao ficam separadas para voce escolher a tarefa certa."
        helpAction={<HelpButton label="Tutorial da pagina" />}
      />

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Patrimonio investido"
          value={formatCurrency(investedCents)}
          description={positionsCount > 0 ? "Soma das posicoes da carteira." : "Importe ou registre movimentos."}
          tone="healthy"
          badge="Carteira"
        />
        <MetricCard
          label="Rentabilidade"
          value={simulation ? formatCurrency(simulation.earningsCents) : "Simule"}
          description={simulation ? "Rendimento estimado no cenario atual." : "Use a aba de simulacao."}
          tone="healthy"
          badge="Estudo"
        />
        <MetricCard
          label="Risco geral"
          value={topRisk}
          description={intelligence ? "Leitura do ativo analisado." : "Sem recomendacao de compra."}
          tone={topRisk === "Alto" ? "danger" : topRisk === "Moderado" ? "attention" : "info"}
          badge="IA"
        />
        <MetricCard
          label="Distribuicao da carteira"
          value={`${positionsCount} ativos`}
          description={`${importsCount} importacoes registradas.`}
          tone="info"
          badge="Resumo"
        />
      </section>

      <InvestmentTabNav activeTab={activeTab} />

      <div className="mt-4">
        {activeTab === "simulation" ? (
          <SimulationTab
            annualRatePercent={annualRatePercent}
            initialAmount={initialAmount}
            monthlyContribution={monthlyContribution}
            months={months}
            simulation={simulation}
          />
        ) : null}

        {activeTab === "analysis" ? (
          <AnalysisTab
            annualRatePercent={annualRatePercent}
            change30dPercent={change30dPercent}
            change7dPercent={change7dPercent}
            dailyChangePercent={dailyChangePercent}
            dividendYield={dividendYield}
            initialAmount={initialAmount}
            intelligence={intelligence}
            monthlyContribution={monthlyContribution}
            months={months}
            pl={pl}
            roe={roe}
            snapshot={marketSnapshot}
            ticker={ticker}
          />
        ) : null}

        {activeTab === "portfolio" ? (
          <section className="grid gap-5 lg:grid-cols-[25rem_minmax(0,1fr)]">
            <SectionCard
              title="Registrar movimento"
              description="Use quando quiser corrigir uma linha pontual ou complementar a importacao."
              action={<WalletCards aria-hidden="true" className="h-5 w-5 text-primary" />}
            >
              <form action={createInvestmentMovement} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Instituicao</span>
                    <select className={inputClassName} name="institution">
                      <option value="XP">XP</option>
                      <option value="B3">B3</option>
                      <option value="INTER">Inter</option>
                      <option value="NUBANK">Nubank</option>
                      <option value="ITAU">Itau</option>
                      <option value="OTHER">Outra</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Plataforma</span>
                    <input className={inputClassName} defaultValue="Manual" name="platformName" />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Ticker</span>
                    <input className={inputClassName} name="ticker" placeholder="PETR4" required />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Tipo de ativo</span>
                    <select className={inputClassName} name="assetType">
                      <option value="acao">Acao</option>
                      <option value="fii">FII</option>
                      <option value="etf">ETF</option>
                      <option value="renda_fixa">Renda fixa</option>
                      <option value="fundo">Fundo</option>
                      <option value="cripto">Cripto</option>
                    </select>
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Movimento</span>
                    <select className={inputClassName} name="movementType">
                      <option value="BUY">Compra</option>
                      <option value="SELL">Venda</option>
                      <option value="POSITION">Posicao inicial</option>
                      <option value="DIVIDEND">Dividendo</option>
                      <option value="JCP">JCP</option>
                      <option value="INCOME">Rendimento</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Data</span>
                    <input className={inputClassName} defaultValue={new Date().toISOString().slice(0, 10)} name="occurredAt" type="date" />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Quantidade</span>
                    <input className={inputClassName} min="0" name="quantity" step="0.000001" type="number" />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Valor total</span>
                    <input className={inputClassName} name="total" placeholder="385,00" required />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-foreground">Taxas</span>
                    <input className={inputClassName} defaultValue="0,00" name="fees" />
                  </label>
                </div>
                <Button type="submit">Salvar movimento</Button>
              </form>
            </SectionCard>

            {portfolio?.positions.length ? (
              <section className="grid gap-4 md:grid-cols-2">
                {portfolio.positions.slice(0, 6).map((position) => (
                  <article className="rounded-lg border bg-card p-5" key={position.id}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm text-muted-foreground">{position.platform.name}</p>
                        <strong className="mt-2 block text-2xl">{position.asset.ticker}</strong>
                      </div>
                      <StatusBadge>{position.asset.assetType}</StatusBadge>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Qtd</p>
                        <strong>{Number(position.quantity).toLocaleString("pt-BR")}</strong>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Medio</p>
                        <strong>{formatCurrency(position.averagePriceCents)}</strong>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Aplicado</p>
                        <strong>{formatCurrency(position.investedCents)}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            ) : (
              <EmptyState
                icon={BriefcaseBusiness}
                eyebrow="Carteira"
                title="Nenhuma posicao importada ainda"
                description="Importe o CSV padrao ou registre um movimento manual para criar posicoes sem digitar tudo linha por linha."
                action={
                  <Button asChild>
                    <a href="/investimentos?tab=import">Importar extrato</a>
                  </Button>
                }
              />
            )}
          </section>
        ) : null}

        {activeTab === "import" ? (
          <section className="grid gap-5 lg:grid-cols-[25rem_minmax(0,1fr)]">
            <SectionCard
              title="Importar extrato"
              description="A importacao gera uma previa revisavel antes de gravar movimentos."
              action={<FileUp aria-hidden="true" className="h-5 w-5 text-primary" />}
            >
              <div className="grid gap-3">
                <Button asChild>
                  <a href="/investimentos/importar">Abrir importacao</a>
                </Button>
                <Button asChild variant="secondary">
                  <a href="/investimentos/importar">Baixar modelo CSV</a>
                </Button>
              </div>
            </SectionCard>

            <SectionCard title="Como a importacao funciona" description="Nada e gravado automaticamente antes da sua confirmacao.">
              <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
                <div className="rounded-md border bg-background/60 p-3">
                  <strong className="text-foreground">1. Envie o arquivo</strong>
                  <p className="mt-2">CSV padrao ja entra no fluxo revisavel.</p>
                </div>
                <div className="rounded-md border bg-background/60 p-3">
                  <strong className="text-foreground">2. Revise a previa</strong>
                  <p className="mt-2">O Derycash mostra problemas antes de salvar.</p>
                </div>
                <div className="rounded-md border bg-background/60 p-3">
                  <strong className="text-foreground">3. Confirme</strong>
                  <p className="mt-2">So entao os movimentos atualizam a carteira.</p>
                </div>
              </div>
              {portfolio?.imports.length ? (
                <div className="mt-5 grid gap-3">
                  {portfolio.imports.slice(0, 4).map((item) => (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-background p-3" key={item.id}>
                      <span>
                        {item.institution} / {item.fileType}
                      </span>
                      <StatusBadge tone={item.status === "CONFIRMED" ? "healthy" : "info"}>{item.status}</StatusBadge>
                    </div>
                  ))}
                </div>
              ) : null}
            </SectionCard>
          </section>
        ) : null}
      </div>

      <SectionCard
        className="mt-6 border-secondary/40 bg-secondary/10"
        title="Leitura educativa"
        description="A IA explica os dados, mas nao inventa numeros e nao substitui sua decisao."
        action={<ShieldCheck aria-hidden="true" className="h-5 w-5 text-secondary" />}
      >
        <p className="text-sm leading-6 text-secondary">
          Antes de investir, estude produtos, riscos, prazos, custos e como cada decisao conversa com seus objetivos.
        </p>
      </SectionCard>
    </main>
  );
}
