import { redirect } from "next/navigation";
import {
  Activity,
  ArrowDownCircle,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  HelpCircle,
  Info,
  PiggyBank,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  WalletCards
} from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import { getCreditCards, simulateCanIBuy } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { saveSimulatedPurchase } from "./actions";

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

function todayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const decisionPanelClasses = {
  CAN_BUY: "border-primary/50 bg-primary/10 text-primary",
  TIGHT: "border-amber-400/50 bg-amber-400/10 text-amber-200",
  DO_NOT_BUY: "border-destructive/50 bg-destructive/10 text-destructive"
};

const decisionLabels = {
  CAN_BUY: "Cabe no mes",
  TIGHT: "Cabe apertado",
  DO_NOT_BUY: "Melhor segurar"
};

const decisionHeadlines = {
  CAN_BUY: "Cabe sem drama. A bufunfa ainda respira.",
  TIGHT: "Cabe, mas fica justo. Vai com calma.",
  DO_NOT_BUY: "Melhor segurar. Essa compra pesa demais."
};

const decisionBadgeTone = {
  CAN_BUY: "healthy",
  TIGHT: "attention",
  DO_NOT_BUY: "danger"
} as const;

const riskLabels = {
  SAFE: "Seguro",
  ATTENTION: "Atencao",
  DANGEROUS: "Perigoso",
  CHAOTIC: "Sobrevivencia"
};

const inputClassName = cn(
  "h-12 rounded-md border bg-background/80 px-3 text-base text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

const formDefaults = {
  description: "Compra simulada",
  category: "Geral"
};

function FlowSteps({ hasSimulation }: { hasSimulation: boolean }) {
  const steps = [
    { number: "1", title: "Preencha", description: "Dados da compra", active: true },
    { number: "2", title: "Simule", description: "Veja o impacto", active: hasSimulation },
    { number: "3", title: "Entenda o impacto", description: "Decida com confianca", active: hasSimulation }
  ];

  return (
    <ol className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
      {steps.map((step, index) => (
        <li className="flex min-w-0 items-center gap-4" key={step.number}>
          <span
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-full border text-base font-semibold",
              step.active ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"
            )}
          >
            {step.number}
          </span>
          <span>
            <strong className="block text-sm text-foreground">{step.title}</strong>
            <span className="mt-1 block text-sm text-muted-foreground">{step.description}</span>
          </span>
          {index < steps.length - 1 ? <span className="hidden h-px w-20 bg-border md:block" /> : null}
        </li>
      ))}
    </ol>
  );
}

function DecisionEquation({
  freeMoney,
  impact,
  projected,
  invoice
}: {
  freeMoney: string;
  impact: string;
  projected: string;
  invoice: string;
}) {
  const items = [
    { label: "Grana livre atual", value: freeMoney, icon: WalletCards, tone: "text-primary bg-primary/10" },
    { label: "Impacto imediato", value: impact, icon: ArrowDownCircle, tone: "text-destructive bg-destructive/10", sign: "-" },
    { label: "Sobra projetada", value: projected, icon: Activity, tone: "text-secondary bg-secondary/10", sign: "=" },
    { label: "Fatura projetada", value: invoice, icon: CreditCard, tone: "text-accent bg-accent/10", sign: "+" }
  ];

  return (
    <SectionCard title="Como decidimos?" description="Entenda o calculo por tras do resultado.">
      <div className="grid gap-3 rounded-lg border bg-background/50 p-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
        {items.map((item, index) => (
          <>
            {index > 0 ? <span className="hidden text-center text-2xl font-semibold text-muted-foreground md:block">{item.sign}</span> : null}
            <div className="flex items-center gap-3" key={item.label}>
              <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-md", item.tone)}>
                <item.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">{item.label}</span>
                <strong className="mt-1 block text-base">{item.value}</strong>
              </span>
            </div>
          </>
        ))}
      </div>
      <p className="mt-3 flex gap-2 rounded-md border bg-background/40 p-3 text-sm text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        A fatura projetada considera compras no credito dentro desta fatura. Compras no debito tem impacto imediato.
      </p>
    </SectionCard>
  );
}

export default async function PossoGastarPage({ searchParams }: PageProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const params = (await searchParams) ?? {};
  const amount = firstParam(params.amount);
  const description = firstParam(params.description) ?? formDefaults.description;
  const category = firstParam(params.category) ?? formDefaults.category;
  const purchasedAt = firstParam(params.purchasedAt) ?? todayInputValue();
  const installmentsCount = Number(firstParam(params.installmentsCount) ?? 1);
  const paymentType = (firstParam(params.paymentType) ?? "CASH") as "CASH" | "DEBIT" | "CREDIT";
  const cards = await getCreditCards(session.user);
  const shouldSimulate = Boolean(amount);
  const simulation = shouldSimulate
    ? await simulateCanIBuy(session.user, {
        description,
        amountCents: reaisToCents(amount),
        installmentsCount: Number.isFinite(installmentsCount) ? installmentsCount : 1,
        paymentType
      })
    : null;
  const projectedInvoice = simulation?.projectedInvoiceCents;

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Posso gastar?"
        title="Posso gastar?"
        description="Simule compras antes da grana sumir e veja o impacto na sua vida financeira."
        helpAction={<HelpButton label="Como funciona?" />}
        action={
          <Button asChild>
            <a href="/gastos">Registrar gasto</a>
          </Button>
        }
      />

      <FlowSteps hasSimulation={Boolean(simulation)} />

      <section className="mt-8 grid gap-6 lg:grid-cols-[29rem_minmax(0,1fr)]">
        <article className="h-fit overflow-hidden rounded-lg border bg-card/80 shadow-xl shadow-black/10">
          <div className="flex items-start justify-between gap-4 border-b p-6">
            <div className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                1
              </span>
              <div>
                <h2 className="text-2xl font-semibold tracking-normal">Nova simulacao</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Informe os detalhes da compra que voce quer analisar.</p>
              </div>
            </div>
            <span className="hidden h-20 w-20 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary sm:grid">
              <ShoppingBag className="h-10 w-10" />
            </span>
          </div>

          <form className="grid gap-5 p-6">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Descricao</span>
              <input
                className={inputClassName}
                defaultValue={description}
                name="description"
                placeholder="Ex.: Tenis novo"
                type="text"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Categoria</span>
                <span className="relative">
                  <input className={cn(inputClassName, "pl-10")} defaultValue={category} name="category" type="text" />
                  <WalletCards className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </span>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Data</span>
                <span className="relative">
                  <input className={cn(inputClassName, "pl-10")} defaultValue={purchasedAt} name="purchasedAt" type="date" />
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </span>
              </label>
            </div>

            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Valor</span>
              <input
                className={inputClassName}
                defaultValue={amount}
                inputMode="decimal"
                name="amount"
                placeholder="R$ 500,00"
                required
                type="text"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Parcelas</span>
                <input className={inputClassName} defaultValue={installmentsCount} max={48} min={1} name="installmentsCount" type="number" />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Pagamento</span>
                <select className={inputClassName} defaultValue={paymentType} name="paymentType">
                  <option value="CASH">A vista</option>
                  <option value="DEBIT">Debito</option>
                  <option value="CREDIT">Credito</option>
                </select>
              </label>
            </div>

            <p className="flex gap-3 rounded-md border bg-background/40 p-4 text-sm text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Simulacao em {Number.isFinite(installmentsCount) ? installmentsCount : 1} parcela via{" "}
              {paymentType === "CREDIT" ? "Credito" : paymentType === "DEBIT" ? "Debito" : "A vista"}.
            </p>

            <Button className="h-13 text-base" type="submit">
              Simular impacto
              <Activity className="h-4 w-4" />
            </Button>
          </form>
        </article>

        {simulation ? (
          <section className="grid gap-4">
            <article
              className={cn(
                "relative overflow-hidden rounded-lg border p-8",
                simulation.decision ? decisionPanelClasses[simulation.decision] : "bg-card text-foreground"
              )}
            >
              <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border border-current/40 bg-current/10">
                  {simulation.decision === "DO_NOT_BUY" ? (
                    <ShieldCheck className="h-10 w-10" />
                  ) : (
                    <CheckCircle2 className="h-10 w-10" />
                  )}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium opacity-80">Resultado da simulacao</p>
                    {simulation.decision ? (
                      <StatusBadge tone={decisionBadgeTone[simulation.decision]}>{decisionLabels[simulation.decision]}</StatusBadge>
                    ) : null}
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold tracking-normal">
                    {simulation.decision ? decisionHeadlines[simulation.decision] : simulation.message}
                  </h2>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-foreground/80">{simulation.message}</p>
                </div>
              </div>
              <ShieldCheck className="absolute right-8 top-1/2 hidden h-32 w-32 -translate-y-1/2 opacity-20 xl:block" />
            </article>

            {simulation.ready ? (
              <>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <MetricCard
                    label="Grana livre atual"
                    value={formatCurrency(simulation.currentFreeMoneyCents ?? 0)}
                    description="Disponivel agora."
                    tone="healthy"
                  />
                  <MetricCard
                    label="Impacto imediato"
                    value={formatCurrency(simulation.immediateImpactCents ?? 0)}
                    description="Saida agora."
                    tone="attention"
                  />
                  <MetricCard
                    label="Sobra projetada"
                    value={formatCurrency(simulation.projectedFreeMoneyCents ?? 0)}
                    description="Apos esta compra."
                    tone={simulation.decision ? decisionBadgeTone[simulation.decision] : "neutral"}
                  />
                  <MetricCard
                    label="Fatura projetada"
                    value={projectedInvoice === undefined ? formatCurrency(0) : formatCurrency(projectedInvoice)}
                    description={paymentType === "CREDIT" ? "Na proxima fatura." : "Nao impacta a fatura."}
                  />
                </div>

                <DecisionEquation
                  freeMoney={formatCurrency(simulation.currentFreeMoneyCents ?? 0)}
                  impact={formatCurrency(simulation.immediateImpactCents ?? 0)}
                  invoice={projectedInvoice === undefined ? formatCurrency(0) : formatCurrency(projectedInvoice)}
                  projected={formatCurrency(simulation.projectedFreeMoneyCents ?? 0)}
                />

                {simulation.projectedCreditCardRisk ? (
                  <StatusBadge tone={decisionBadgeTone[simulation.decision ?? "TIGHT"]}>
                    Risco da fatura: {riskLabels[simulation.projectedCreditCardRisk]}
                  </StatusBadge>
                ) : null}
              </>
            ) : null}

            {simulation.ready ? (
              <SectionCard
                eyebrow="Transformar em registro"
                title="Salvar essa compra"
                description="Transforme esta simulacao em um registro real."
                action={<Bookmark aria-hidden="true" className="h-5 w-5 text-secondary" />}
              >
                <form action={saveSimulatedPurchase}>
                  <input name="description" type="hidden" value={description} />
                  <input name="category" type="hidden" value={category} />
                  <input name="purchasedAt" type="hidden" value={purchasedAt} />
                  <input name="amountCents" type="hidden" value={reaisToCents(amount)} />
                  <input name="installmentsCount" type="hidden" value={Number.isFinite(installmentsCount) ? installmentsCount : 1} />
                  <input name="paymentType" type="hidden" value={paymentType} />

                  {paymentType === "CREDIT" ? (
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-foreground">Cartao</span>
                      <select className={inputClassName} disabled={cards.length === 0} name="creditCardId" required>
                        {cards.map((card) => (
                          <option key={card.id} value={card.id}>
                            {card.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}

                  {paymentType === "CREDIT" && cards.length === 0 ? (
                    <p className="mt-4 text-sm text-muted-foreground">Cadastre um cartao antes de salvar compras no credito.</p>
                  ) : null}

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button asChild variant="secondary">
                      <a href="/posso-gastar">
                        <RefreshCcw className="h-4 w-4" />
                        Simular outra compra
                      </a>
                    </Button>
                    <Button disabled={paymentType === "CREDIT" && cards.length === 0} type="submit">
                      {paymentType === "CREDIT" ? "Salvar compra" : "Salvar como gasto"}
                      <Bookmark className="h-4 w-4" />
                    </Button>
                    {paymentType === "CREDIT" && cards.length === 0 ? (
                      <Button asChild variant="secondary">
                        <a href="/cartoes">Cadastrar cartao</a>
                      </Button>
                    ) : null}
                  </div>
                </form>
              </SectionCard>
            ) : null}
          </section>
        ) : (
          <EmptyState
            icon={PiggyBank}
            eyebrow="Nenhuma compra simulada ainda"
            title="Pergunte antes de gastar"
            description="O simulador compara a compra com sua grana livre agora, contas, fatura, metas e reserva de imprevistos."
            action={
              <Button asChild variant="secondary">
                <a href="/posso-gastar?description=Sapato&category=Geral&amount=R%24%20500%2C00&installmentsCount=1&paymentType=DEBIT">
                  <HelpCircle className="h-4 w-4" />
                  Ver exemplo
                </a>
              </Button>
            }
          />
        )}
      </section>
    </main>
  );
}
