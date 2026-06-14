import { redirect } from "next/navigation";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Landmark,
  Layers3,
  Plus,
  ReceiptText,
  Trash2,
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
import { getCreditCardInvoices, getCreditCardPurchases, getCreditCards } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import {
  createCreditCard,
  createCreditCardPurchase,
  deleteCreditCard,
  deleteCreditCardPurchase,
  payCreditCardInstallment,
  payCreditCardInvoice
} from "./actions";

const monthFormatter = new Intl.DateTimeFormat("pt-BR", {
  month: "short",
  year: "numeric",
  timeZone: "UTC"
});

const inputClassName = cn(
  "h-12 w-full rounded-md border bg-background/80 px-3 text-sm text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

function formatInvoiceMonth(value: string) {
  return monthFormatter.format(new Date(value));
}

function todayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

export default async function CartoesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const [cards, purchases, invoices] = await Promise.all([
    getCreditCards(session.user),
    getCreditCardPurchases(session.user),
    getCreditCardInvoices(session.user)
  ]);
  const activeCards = cards.filter((card) => card.active);
  const totalLimitCents = activeCards.reduce((total, card) => total + card.limitCents, 0);
  const openInvoiceCents = invoices.reduce((total, invoice) => total + invoice.pendingCents, 0);
  const paidInvoices = invoices.filter((invoice) => invoice.status === "PAID");

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Cartoes de credito"
        title="Monstro da fatura"
        description="Cadastre seus cartoes para o Bufunfometro enxergar limite, vencimento e fechamento antes das compras parceladas entrarem na jogada."
        helpAction={<HelpButton label="Como usar cartoes?" />}
        action={
          <Button asChild>
            <a href="#novo-cartao">
              <Plus className="h-4 w-4" />
              Novo cartao
            </a>
          </Button>
        }
      />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard label="Cartoes ativos" value={String(activeCards.length)} description="Cartoes liberados para compras." tone="info" />
        <MetricCard label="Limite total" value={formatCurrency(totalLimitCents)} description="Soma dos limites cadastrados." tone="healthy" />
        <MetricCard label="Faturas abertas" value={formatCurrency(openInvoiceCents)} description={`${paidInvoices.length} fatura(s) ja pagas.`} tone={openInvoiceCents > 0 ? "attention" : "healthy"} />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_30rem]">
        <SectionCard
          title="Fechamentos e parcelas"
          description="Acompanhe faturas atuais e marque parcelas como pagas quando necessario."
          action={<StatusBadge tone={openInvoiceCents > 0 ? "attention" : "healthy"}>{invoices.length} faturas</StatusBadge>}
        >
          {invoices.length === 0 ? (
            <EmptyState
              icon={ReceiptText}
              eyebrow="Faturas"
              title="Nenhuma fatura montada ainda"
              description="Cadastre uma compra no cartao para gerar parcelas e enxergar fechamentos futuros."
            />
          ) : (
            <div className="grid gap-4">
              {invoices.slice(0, 6).map((invoice) => (
                <article key={invoice.id} className="rounded-lg border bg-background/45 p-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-semibold tracking-normal">{invoice.creditCardName}</h3>
                        <StatusBadge>{formatInvoiceMonth(invoice.invoiceMonth)}</StatusBadge>
                        <StatusBadge tone={invoice.status === "PAID" ? "healthy" : "attention"}>
                          {invoice.status === "PAID" ? "Paga" : "Pendente"}
                        </StatusBadge>
                      </div>
                      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="h-4 w-4" />
                        Vence no dia {invoice.dueDay}.
                      </p>
                    </div>
                    <div className="md:text-right">
                      <strong className="block text-2xl font-semibold">{formatCurrency(invoice.totalCents)}</strong>
                      <span className="text-sm text-muted-foreground">{formatCurrency(invoice.pendingCents)} pendentes</span>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2">
                    {invoice.installments.map((installment) => (
                      <div key={installment.id} className="flex flex-col gap-3 rounded-md border bg-card/70 p-3 md:flex-row md:items-center md:justify-between">
                        <div>
                          <p className="text-sm font-medium">{installment.purchaseDescription}</p>
                          <p className="text-xs text-muted-foreground">
                            {installment.purchaseCategory} - parcela {installment.number}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <strong>{formatCurrency(installment.amountCents)}</strong>
                          {installment.paidAt ? (
                            <StatusBadge tone="healthy">Paga</StatusBadge>
                          ) : (
                            <form action={payCreditCardInstallment}>
                              <input name="installmentId" type="hidden" value={installment.id} />
                              <Button type="submit" variant="secondary">
                                Pagar parcela
                              </Button>
                            </form>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {invoice.status !== "PAID" ? (
                    <form action={payCreditCardInvoice} className="mt-5 flex justify-end">
                      <input name="creditCardId" type="hidden" value={invoice.creditCardId} />
                      <input name="invoiceMonth" type="hidden" value={invoice.invoiceMonth} />
                      <Button type="submit">
                        <CheckCircle2 className="h-4 w-4" />
                        Marcar fatura como paga
                      </Button>
                    </form>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </SectionCard>

        <form action={createCreditCard} className={cn(surfaceClasses.subtleCard, "grid h-fit gap-5 p-6")} id="novo-cartao">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary">
              <CreditCard className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">Cadastrar cartao</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Informe limite, fechamento e vencimento.</p>
            </div>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Nome</span>
            <input className={inputClassName} name="name" placeholder="Nubank roxinho" required type="text" />
          </label>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Instituicao</span>
            <span className="relative">
              <input className={cn(inputClassName, "pl-10")} name="institution" placeholder="Nubank" type="text" />
              <Landmark className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </span>
          </label>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Limite</span>
            <input className={inputClassName} inputMode="decimal" name="limit" placeholder="R$ 3.000,00" required type="text" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Fechamento</span>
              <input className={inputClassName} max={31} min={1} name="closingDay" required type="number" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Vencimento</span>
              <input className={inputClassName} max={31} min={1} name="dueDay" required type="number" />
            </label>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Cor</span>
            <input className={cn(inputClassName, "p-1")} defaultValue="#24ffa1" name="color" type="color" />
          </label>

          <Button className="h-13 text-base" type="submit">
            <WalletCards className="h-4 w-4" />
            Salvar cartao
          </Button>
        </form>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_30rem]">
        <SectionCard title="Cartoes cadastrados" description="Revise limite, vencimento e fechamento de cada cartao.">
          {cards.length === 0 ? (
            <EmptyState
              icon={CreditCard}
              eyebrow="Cartoes"
              title="O monstro da fatura ainda esta dormindo"
              description="Cadastre pelo menos um cartao para registrar compras, parcelas e faturas futuras."
            />
          ) : (
            <div className="grid gap-4">
              {cards.map((card) => (
                <article key={card.id} className="overflow-hidden rounded-lg border bg-background/45">
                  <div className="h-2" style={{ backgroundColor: card.color ?? "#24ffa1" }} />
                  <div className="p-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl font-semibold tracking-normal">{card.name}</h2>
                          {card.institution ? <StatusBadge>{card.institution}</StatusBadge> : null}
                          <StatusBadge tone={card.active ? "healthy" : "neutral"}>{card.active ? "Ativo" : "Inativo"}</StatusBadge>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Fecha no dia {card.closingDay}. Vence no dia {card.dueDay}.
                        </p>
                      </div>
                      <strong className="text-2xl font-semibold">{formatCurrency(card.limitCents)}</strong>
                    </div>

                    <form action={deleteCreditCard} className="mt-5 flex justify-end">
                      <input name="cardId" type="hidden" value={card.id} />
                      <Button type="submit" variant="ghost">
                        <Trash2 className="h-4 w-4" />
                        Remover
                      </Button>
                    </form>
                  </div>
                </article>
              ))}
            </div>
          )}
        </SectionCard>

        <form action={createCreditCardPurchase} className={cn(surfaceClasses.subtleCard, "grid h-fit gap-5 p-6")}>
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-destructive/40 bg-destructive/10 text-destructive">
              <BadgeDollarSign className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">Cadastrar parcela</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Transforme uma compra em faturas futuras visiveis.</p>
            </div>
          </div>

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

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Descricao</span>
            <input className={inputClassName} disabled={cards.length === 0} name="description" placeholder="Mercado" required type="text" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Valor total</span>
              <input className={inputClassName} disabled={cards.length === 0} inputMode="decimal" name="totalAmount" placeholder="R$ 600,00" required type="text" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Parcelas</span>
              <input className={inputClassName} defaultValue={1} disabled={cards.length === 0} max={48} min={1} name="installmentsCount" required type="number" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Data</span>
              <input className={inputClassName} defaultValue={todayInputValue()} disabled={cards.length === 0} name="purchasedAt" required type="date" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Categoria</span>
              <span className="relative">
                <input className={cn(inputClassName, "pl-10")} defaultValue="Geral" disabled={cards.length === 0} name="category" required type="text" />
                <Layers3 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </span>
            </label>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Observacao</span>
            <textarea
              className="min-h-24 rounded-md border bg-background/80 px-3 py-2 text-foreground shadow-inner shadow-black/20 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              disabled={cards.length === 0}
              name="notes"
              placeholder="Opcional"
            />
          </label>

          <Button className="h-13 text-base" disabled={cards.length === 0} type="submit">
            Salvar compra
          </Button>
        </form>
      </section>

      <SectionCard
        className="mt-8"
        title="Faturas futuras"
        description="Compras parceladas mostram a primeira e a ultima fatura para evitar susto."
        action={
          <Button asChild variant="ghost">
            <a href="/posso-gastar">
              Simular antes de comprar
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        }
      >
        {purchases.length === 0 ? (
          <EmptyState
            icon={ReceiptText}
            eyebrow="Compras parceladas"
            title="A fatura ainda nao mordeu"
            description="Registre compras para distribuir parcelas nas faturas e enxergar o impacto antes do susto."
          />
        ) : (
          <div className="grid gap-4">
            {purchases.map((purchase) => {
              const firstInstallment = purchase.installments[0];
              const lastInstallment = purchase.installments[purchase.installments.length - 1];

              return (
                <article key={purchase.id} className="rounded-lg border bg-background/45 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-semibold tracking-normal">{purchase.description}</h3>
                        <StatusBadge>{purchase.creditCard.name}</StatusBadge>
                        <StatusBadge tone="info">{purchase.installmentsCount}x</StatusBadge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {purchase.category}. Primeira fatura em {firstInstallment ? formatInvoiceMonth(firstInstallment.invoiceMonth) : "-"}; ultima em{" "}
                        {lastInstallment ? formatInvoiceMonth(lastInstallment.invoiceMonth) : "-"}.
                      </p>
                    </div>
                    <strong className="text-2xl font-semibold">{formatCurrency(purchase.totalAmountCents)}</strong>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {purchase.installments.slice(0, 6).map((installment) => (
                      <span key={installment.id} className="rounded-md border bg-card/70 px-3 py-2 text-xs text-muted-foreground">
                        {installment.number}/{purchase.installmentsCount} - {formatCurrency(installment.amountCents)}
                      </span>
                    ))}
                  </div>

                  <form action={deleteCreditCardPurchase} className="mt-5 flex justify-end">
                    <input name="purchaseId" type="hidden" value={purchase.id} />
                    <Button type="submit" variant="ghost">
                      <Trash2 className="h-4 w-4" />
                      Remover compra
                    </Button>
                  </form>
                </article>
              );
            })}
          </div>
        )}
      </SectionCard>
    </main>
  );
}
