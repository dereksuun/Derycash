import { redirect } from "next/navigation";
import { ArrowRight, BadgeDollarSign, CalendarDays, CircleDollarSign, Layers3, Plus, ReceiptText, Trash2, WalletCards } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { AnimatedDataList } from "@/components/motion/animated-data-list";
import { Button } from "@/components/ui/button";
import { getTransactions } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { createTransaction, deleteTransaction } from "./actions";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric"
});

const inputClassName = cn(
  "h-12 w-full rounded-md border bg-background/80 px-3 text-sm text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

function todayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

export default async function GastosPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const transactions = await getTransactions(session.user);
  const totalCents = transactions.reduce((total, transaction) => total + transaction.amountCents, 0);
  const categories = new Set(transactions.map((transaction) => transaction.category));

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Gastos avulsos"
        title="Registro rapido"
        description="Anote Pix, debito, dinheiro e pequenas compras do dia a dia para a grana livre nao virar ficcao."
        helpAction={<HelpButton label="Como registrar gastos?" />}
        action={
          <Button asChild>
            <a href="#novo-gasto">
              <Plus className="h-4 w-4" />
              Registrar gasto
            </a>
          </Button>
        }
      />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard label="Gastos registrados" value={String(transactions.length)} description="Lancamentos avulsos no historico." tone="info" />
        <MetricCard label="Total no historico" value={formatCurrency(totalCents)} description="Soma dos gastos cadastrados." tone="attention" />
        <MetricCard label="Categorias usadas" value={String(categories.size)} description="Ajuda o dashboard a montar o raio-X." tone="healthy" />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem]">
        <AnimatedDataList>
          {transactions.length === 0 ? (
            <EmptyState
              description="Registre os pequenos gastos para o dashboard mostrar a sobra real do mes."
              eyebrow="Nenhum gasto avulso registrado."
              icon={BadgeDollarSign}
              title="A grana ainda parece intacta"
              action={
                <Button asChild variant="secondary">
                  <a href="#novo-gasto">
                    Cadastrar primeiro gasto
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              }
            />
          ) : (
            transactions.map((transaction) => (
              <article key={transaction.id} className="rounded-lg border bg-card/80 p-5 opacity-0 shadow-xl shadow-black/10" data-list-row>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-destructive/35 bg-destructive/10 text-destructive">
                      <ReceiptText className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold tracking-normal">{transaction.description}</h2>
                        <StatusBadge>{transaction.category}</StatusBadge>
                        <StatusBadge tone="info">{transaction.paymentType}</StatusBadge>
                      </div>
                      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="h-4 w-4" />
                        {dateFormatter.format(new Date(transaction.occurredAt))}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:justify-end">
                    <strong className="text-2xl font-semibold">{formatCurrency(transaction.amountCents)}</strong>
                    <form action={deleteTransaction}>
                      <input name="transactionId" type="hidden" value={transaction.id} />
                      <Button aria-label={`Remover ${transaction.description}`} className="h-10 w-10 p-0" type="submit" variant="ghost">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </div>
              </article>
            ))
          )}
        </AnimatedDataList>

        <form action={createTransaction} className={cn(surfaceClasses.subtleCard, "grid h-fit gap-5 p-6")} id="novo-gasto">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-destructive/40 bg-destructive/10 text-destructive">
              <Plus className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">Cadastrar gasto</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Registre a saida antes dela sumir da memoria.</p>
            </div>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Descricao</span>
            <input className={inputClassName} name="description" placeholder="Almoco" required type="text" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Valor</span>
              <input className={inputClassName} inputMode="decimal" name="amount" placeholder="R$ 35,00" required type="text" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Data</span>
              <input className={inputClassName} defaultValue={todayInputValue()} name="occurredAt" required type="date" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Categoria</span>
              <span className="relative">
                <input className={cn(inputClassName, "pl-10")} defaultValue="Geral" name="category" required type="text" />
                <Layers3 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </span>
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Pagamento</span>
              <select className={inputClassName} defaultValue="PIX" name="paymentType">
                <option value="PIX">Pix</option>
                <option value="DEBITO">Debito</option>
                <option value="DINHEIRO">Dinheiro</option>
                <option value="OUTRO">Outro</option>
              </select>
            </label>
          </div>

          <Button className="h-13 text-base" type="submit">
            <WalletCards className="h-4 w-4" />
            Salvar gasto
          </Button>

          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <CircleDollarSign className="h-4 w-4 text-primary" />
            O dashboard recalcula a grana livre apos salvar.
          </p>
        </form>
      </section>
    </main>
  );
}
