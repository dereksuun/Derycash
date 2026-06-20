import { redirect } from "next/navigation";
import { ArrowRight, CalendarDays, CircleDollarSign, Home, Plus, ReceiptText, Trash2, WalletCards } from "lucide-react";
import { auth } from "@/auth";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { Button } from "@/components/ui/button";
import { getRecurringExpenses } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { createRecurringExpense, deleteRecurringExpense, payRecurringExpense } from "./actions";

const inputClassName = cn(
  "h-12 w-full rounded-md border bg-background/80 px-3 text-sm text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

function averageVariableHistoryCents(expense: Awaited<ReturnType<typeof getRecurringExpenses>>[number]) {
  const paidOrEstimatedValues = expense.monthlyExpenses
    .map((monthlyExpense) => monthlyExpense.actualAmountCents ?? monthlyExpense.expectedAmountCents)
    .filter((value) => value > 0);

  if (paidOrEstimatedValues.length === 0) return null;
  return Math.round(paidOrEstimatedValues.reduce((sum, value) => sum + value, 0) / paidOrEstimatedValues.length);
}

type RecurringExpenseItem = Awaited<ReturnType<typeof getRecurringExpenses>>[number];
type ExpenseStatus = RecurringExpenseItem["monthlyExpenses"][number]["status"];

const typeLabels: Record<string, string> = {
  FIXA: "Fixa",
  VARIAVEL: "Variavel",
  ASSINATURA: "Assinatura",
  TEMPORARIA: "Temporaria"
};

const statusLabels: Record<ExpenseStatus, string> = {
  PENDING: "Pendente",
  PAID: "Paga",
  OVERDUE: "Atrasada",
  IGNORED: "Ignorada",
  CANCELED: "Cancelada"
};

function getStatusTone(status: ExpenseStatus) {
  if (status === "PAID") return "healthy";
  if (status === "OVERDUE") return "danger";
  if (status === "PENDING") return "attention";
  return "neutral";
}

function RecurringExpensesTable({ expenses, paidCount }: { expenses: RecurringExpenseItem[]; paidCount: number }) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        description="Comece pelas contas que sempre aparecem: moradia, internet, celular, assinaturas e mensalidades."
        eyebrow="Nenhum boleto inevitavel cadastrado."
        icon={ReceiptText}
        title="Ou voce esta livre, ou esqueceu de alguma coisa"
        action={
          <Button asChild variant="secondary">
            <a href="#nova-conta">
              Cadastrar primeira conta
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        }
      />
    );
  }

  return (
    <section className={cn(surfaceClasses.subtleCard, "overflow-hidden p-0")}>
      <div className="border-b px-5 py-4">
        <h2 className="text-xl font-semibold tracking-normal">Contas cadastradas</h2>
        <p className="mt-1 text-sm text-muted-foreground">Lista com tipo, valor previsto, vencimento e status do mes.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Conta</th>
              <th className="px-4 py-3 font-medium">Tipo</th>
              <th className="px-4 py-3 font-medium">Valor</th>
              <th className="px-4 py-3 font-medium">Vencimento</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">Acoes</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => {
              const monthlyExpense = expense.monthlyExpenses[0];
              const status = monthlyExpense?.status ?? expense.status;
              const isPaid = status === "PAID";
              const variableAverageCents = expense.isVariable ? averageVariableHistoryCents(expense) : null;

              return (
                <tr className="border-t transition-colors hover:bg-muted/30" key={expense.id}>
                  <td className="px-5 py-4 align-top">
                    <strong className="block text-base font-semibold text-foreground">{expense.name}</strong>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <StatusBadge>{expense.category}</StatusBadge>
                      {expense.isEssential ? <StatusBadge tone="info">Essencial</StatusBadge> : null}
                      {expense.isVariable ? <StatusBadge tone="attention">Pode variar</StatusBadge> : null}
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <span className="block font-medium text-foreground">{typeLabels[expense.type] ?? expense.type}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{expense.isVariable ? "Valor variavel" : "Valor fixo"}</span>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <strong className="block text-base font-semibold">{formatCurrency(expense.expectedAmountCents)}</strong>
                    {variableAverageCents ? (
                      <span className="mt-1 block text-xs text-muted-foreground">Media: {formatCurrency(variableAverageCents)}</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <CalendarDays className="h-4 w-4 text-secondary" />
                      Dia {expense.dueDay}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <StatusBadge tone={getStatusTone(status)}>{statusLabels[status]}</StatusBadge>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="flex justify-end gap-2">
                      <form action={payRecurringExpense} className="flex items-center gap-2">
                        <input name="expenseId" type="hidden" value={expense.id} />
                        <input
                          aria-label={`Valor pago de ${expense.name}`}
                          className={cn(inputClassName, "h-10 w-28")}
                          name="actualAmount"
                          placeholder={formatCurrency(expense.expectedAmountCents)}
                          type="text"
                        />
                        <Button className="h-10" disabled={isPaid} type="submit">
                          Pagar
                        </Button>
                      </form>

                      <form action={deleteRecurringExpense}>
                        <input name="expenseId" type="hidden" value={expense.id} />
                        <Button aria-label={`Remover ${expense.name}`} className="h-10 w-10 p-0" type="submit" variant="ghost">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {paidCount > 0 ? (
        <p className="border-t px-5 py-4 text-sm text-muted-foreground">
          {paidCount} conta{paidCount > 1 ? "s" : ""} ja marcada{paidCount > 1 ? "s" : ""} como paga
          {paidCount > 1 ? "s" : ""} neste mes.
        </p>
      ) : null}
    </section>
  );
}

export default async function ContasPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const expenses = await getRecurringExpenses(session.user);
  const pendingExpenses = expenses.filter((expense) => expense.monthlyExpenses[0]?.status !== "PAID");
  const paidExpenses = expenses.filter((expense) => expense.monthlyExpenses[0]?.status === "PAID");
  const pendingTotalCents = pendingExpenses.reduce((total, expense) => total + expense.expectedAmountCents, 0);

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Contas fixas"
        title="Boletos inevitaveis"
        description="Cadastre aluguel, internet, academia e qualquer compromisso que precisa entrar na conta antes da grana parecer livre demais."
        helpAction={<HelpButton label="Como usar contas?" />}
        action={
          <Button asChild>
            <a href="#nova-conta">
              <Plus className="h-4 w-4" />
              Nova conta
            </a>
          </Button>
        }
      />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard label="Contas cadastradas" value={String(expenses.length)} description="Compromissos recorrentes." tone="info" />
        <MetricCard label="Pendentes no mes" value={String(pendingExpenses.length)} description="Ainda entram no calculo da grana livre." tone={pendingExpenses.length > 0 ? "attention" : "healthy"} />
        <MetricCard label="Grana comprometida" value={formatCurrency(pendingTotalCents)} description="Valor previsto pendente." tone={pendingTotalCents > 0 ? "attention" : "healthy"} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_30rem]">
        <RecurringExpensesTable expenses={expenses} paidCount={paidExpenses.length} />

        <form action={createRecurringExpense} className={cn(surfaceClasses.subtleCard, "grid h-fit gap-5 p-6")} id="nova-conta">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary">
              <Plus className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">Cadastrar boleto</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Inclua o compromisso antes de ele virar surpresa.</p>
            </div>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Nome</span>
            <span className="relative">
              <input className={cn(inputClassName, "pl-10")} name="name" placeholder="Internet" required type="text" />
              <Home className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </span>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Valor previsto</span>
              <input className={inputClassName} inputMode="decimal" name="expectedAmount" placeholder="R$ 120,00" required type="text" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Vencimento</span>
              <input className={inputClassName} max={31} min={1} name="dueDay" required type="number" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Categoria</span>
              <input className={inputClassName} defaultValue="Casa" name="category" required type="text" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Tipo</span>
              <select className={inputClassName} defaultValue="FIXA" name="type">
                <option value="FIXA">Fixa</option>
                <option value="VARIAVEL">Variavel</option>
                <option value="ASSINATURA">Assinatura</option>
                <option value="TEMPORARIA">Temporaria</option>
              </select>
            </label>
          </div>

          <label className="flex items-center gap-3 rounded-md border bg-background/60 p-3 text-sm">
            <input defaultChecked name="isEssential" type="checkbox" />
            Conta essencial
          </label>
          <label className="flex items-center gap-3 rounded-md border bg-background/60 p-3 text-sm">
            <input name="isVariable" type="checkbox" />
            Valor pode variar
          </label>

          <Button className="h-13 text-base" type="submit">
            <WalletCards className="h-4 w-4" />
            Salvar conta
          </Button>

          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <CircleDollarSign className="h-4 w-4 text-primary" />
            Contas pendentes entram no calculo da grana livre.
          </p>
        </form>
      </section>
    </main>
  );
}
