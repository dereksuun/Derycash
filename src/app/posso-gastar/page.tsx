import { redirect } from "next/navigation";
import { CreditCard, PiggyBank, ShieldCheck } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { CalculationBreakdownCard } from "@/components/help/calculation-breakdown-card";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import { getCreditCards, simulateCanIBuy } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { saveSimulatedPurchase } from "./actions";

function reaisToCents(value: string | undefined) {
  const normalized = String(value ?? "0").replace(/\./g, "").replace(",", ".");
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
  "h-11 rounded-md border bg-background px-3 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

const formDefaults = {
  description: "Compra simulada",
  category: "Geral"
};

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
        title="Simule antes de comprar"
        description="Informe valor, forma de pagamento e parcelas. O Derycash mostra o impacto na grana livre agora, na fatura e na folga do mes."
        helpAction={<HelpButton label="Como decidir" />}
        action={
          <Button asChild>
          <a href="/dashboard">Dashboard</a>
          </Button>
        }
      />

      <section className="mt-8 grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]">
        <SectionCard
          className="h-fit"
          eyebrow="Nova simulacao"
          title="Compra que voce quer testar"
          description="Preencha, simule, entenda a decisao e salve apenas se fizer sentido."
          action={<ShieldCheck aria-hidden="true" className="h-5 w-5 text-secondary" />}
        >
          <form className="grid gap-4">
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
                <input className={inputClassName} defaultValue={category} name="category" type="text" />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Data</span>
                <input className={inputClassName} defaultValue={purchasedAt} name="purchasedAt" type="date" />
              </label>
            </div>

            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Valor</span>
              <input
                className={inputClassName}
                defaultValue={amount}
                inputMode="decimal"
                name="amount"
                placeholder="250,00"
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

            <Button type="submit">Simular compra</Button>
          </form>
        </SectionCard>

        {simulation ? (
          <section className="grid gap-4">
            <article
              className={cn(
                "rounded-lg border p-6",
                simulation.decision ? decisionPanelClasses[simulation.decision] : "bg-card text-foreground"
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm opacity-80">Resultado</p>
                {simulation.decision ? (
                  <StatusBadge tone={decisionBadgeTone[simulation.decision]}>{decisionLabels[simulation.decision]}</StatusBadge>
                ) : null}
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal">{simulation.message}</h2>
            </article>

            {simulation.ready ? (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <MetricCard
                    label="Grana livre agora"
                    value={formatCurrency(simulation.currentFreeMoneyCents ?? 0)}
                    description="Quanto voce tinha antes desta simulacao."
                    tone="healthy"
                  />
                  <MetricCard
                    label="Impacto imediato"
                    value={formatCurrency(simulation.immediateImpactCents ?? 0)}
                    description="Quanto essa compra pesa na decisao de agora."
                    tone="attention"
                  />
                  <MetricCard
                    label="Sobra projetada"
                    value={formatCurrency(simulation.projectedFreeMoneyCents ?? 0)}
                    description="Estimativa depois de considerar a compra."
                    tone={simulation.decision ? decisionBadgeTone[simulation.decision] : "neutral"}
                  />
                  <MetricCard
                    label="Fatura projetada"
                    value={projectedInvoice === undefined ? "Nao se aplica" : formatCurrency(projectedInvoice)}
                    description={paymentType === "CREDIT" ? "Como a fatura ficaria apos salvar." : "Compra sem impacto em fatura."}
                  />
                </div>

                <CalculationBreakdownCard
                  title="Como decidimos?"
                  description="A simulacao compara o valor da compra com a grana livre e com o tipo de pagamento escolhido."
                  items={[
                    {
                      label: "Grana livre antes",
                      value: formatCurrency(simulation.currentFreeMoneyCents ?? 0),
                      operation: "+"
                    },
                    {
                      label: "Impacto da compra",
                      value: formatCurrency(simulation.immediateImpactCents ?? 0),
                      operation: "-"
                    },
                    {
                      label: "Sobra projetada",
                      value: formatCurrency(simulation.projectedFreeMoneyCents ?? 0),
                      operation: "="
                    },
                    ...(simulation.projectedCreditCardRisk
                      ? [
                          {
                            label: "Risco da fatura",
                            value: riskLabels[simulation.projectedCreditCardRisk],
                            description: "Leitura do peso do cartao depois da compra."
                          }
                        ]
                      : [])
                  ]}
                  footer="A simulacao e um apoio de organizacao. Voce decide se a compra faz sentido para o momento."
                />
              </>
            ) : null}

            {simulation.ready ? (
              <SectionCard
                eyebrow="Transformar em registro"
                title="Salvar essa compra"
                description="Se voce decidiu seguir, o Derycash registra a compra no modulo certo e recalcula o dashboard."
                action={<CreditCard aria-hidden="true" className="h-5 w-5 text-secondary" />}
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
                    <Button disabled={paymentType === "CREDIT" && cards.length === 0} type="submit">
                      Salvar compra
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
          />
        )}
      </section>
    </main>
  );
}
