import { redirect } from "next/navigation";
import { ArrowRight, BarChart3, CalendarDays, DatabaseZap, RefreshCcw, ShieldCheck, TrendingUp } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { getMarketIndicators } from "@/lib/api";
import { surfaceClasses } from "@/lib/ui/tokens";
import { refreshMarketIndicators } from "./actions";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC"
});

export default async function IndicadoresPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const indicators = await getMarketIndicators(session.user);
  const latestUpdate = indicators
    .map((indicator) => new Date(indicator.updatedAt).getTime())
    .filter(Number.isFinite)
    .sort((a, b) => b - a)[0];

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Radar financeiro"
        title="Indicadores"
        description="Dados macroeconomicos em cache para apoiar estudos e simulacoes sem depender de consultas excessivas."
        helpAction={<HelpButton label="Como usar indicadores?" />}
        action={
          <>
            <form action={refreshMarketIndicators}>
              <Button type="submit">
                <RefreshCcw className="h-4 w-4" />
                Atualizar indicadores
              </Button>
            </form>
            <Button asChild variant="secondary">
              <a href="/investimentos">
                Investimentos
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </>
        }
      />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Indicadores ativos"
          value={String(indicators.length)}
          description="Series disponiveis no cache atual."
          tone={indicators.length > 0 ? "healthy" : "attention"}
          badge="Cache"
        />
        <MetricCard
          label="Ultima atualizacao"
          value={latestUpdate ? dateFormatter.format(new Date(latestUpdate)) : "Sem registro"}
          description="Dados atualizados pelo backend."
          tone="info"
        />
        <MetricCard
          label="Uso recomendado"
          value="Educativo"
          description="Nao substitui estudo de produto, risco, prazo e liquidez."
          tone="attention"
        />
      </section>

      <SectionCard
        className="mt-8 border-secondary/40 bg-secondary/10"
        title="Leitura com contexto"
        description="Indicadores ajudam a estudar cenarios, mas nao dizem sozinhos onde investir."
        action={<ShieldCheck aria-hidden="true" className="h-6 w-6 text-secondary" />}
      >
        <p className="text-sm leading-6 text-secondary">
          Use Selic, IPCA, CDI e outros dados como pano de fundo para simulacoes. O Derycash evita transformar esses numeros em recomendacao direta.
        </p>
      </SectionCard>

      {indicators.length > 0 ? (
        <>
          <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {indicators.map((indicator) => (
              <article key={indicator.code} className="rounded-lg border bg-card/80 p-5 shadow-xl shadow-black/10">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-primary/40 bg-primary/10 text-primary">
                    <TrendingUp className="h-6 w-6" />
                  </span>
                  <StatusBadge tone="info">{indicator.code}</StatusBadge>
                </div>
                <p className="mt-5 text-sm text-muted-foreground">{indicator.name}</p>
                <strong className="mt-3 block text-4xl font-semibold tracking-normal">
                  <AnimatedNumber value={Number(indicator.value)} kind="percent" />
                </strong>
                <div className="mt-5 grid gap-2 rounded-md border bg-background/45 p-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-secondary" />
                    Referencia {dateFormatter.format(new Date(indicator.referenceAt))}
                  </span>
                  <span className="flex items-center gap-2">
                    <DatabaseZap className="h-4 w-4 text-primary" />
                    {indicator.source}
                  </span>
                </div>
              </article>
            ))}
          </section>

          <SectionCard
            className="mt-8"
            title="Cache de mercado"
            description="A atualizacao diaria fica a cargo da rota protegida de cron no backend."
            action={<StatusBadge tone="healthy">Operacional</StatusBadge>}
          >
            <p className="text-sm text-muted-foreground">
              Ultima atualizacao registrada: {latestUpdate ? dateFormatter.format(new Date(latestUpdate)) : "sem registro"}.
            </p>
          </SectionCard>
        </>
      ) : (
        <EmptyState
          className="mt-8"
          icon={BarChart3}
          eyebrow="Indicadores"
          title="O radar ainda esta sem sinal"
          description="Atualize agora para buscar Selic, IPCA, CDI e outros dados educativos no Banco Central."
          action={
            <form action={refreshMarketIndicators}>
              <Button type="submit" variant="secondary">
                <RefreshCcw className="h-4 w-4" />
                Atualizar agora
              </Button>
            </form>
          }
        />
      )}
    </main>
  );
}
