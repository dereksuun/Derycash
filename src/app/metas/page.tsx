import { redirect } from "next/navigation";
import { ArrowRight, CalendarDays, CircleDollarSign, Goal, PiggyBank, Plus, Target, Trash2, TrendingUp, WalletCards } from "lucide-react";
import { auth } from "@/auth";
import { ActionPanel } from "@/components/app/action-panel";
import { MetricCard } from "@/components/app/metric-card";
import { MetricGrid } from "@/components/app/metric-grid";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { HelpButton } from "@/components/help/help-button";
import { AnimatedProgressBar } from "@/components/motion/animated-progress-bar";
import { Button } from "@/components/ui/button";
import { getGoals } from "@/lib/api";
import { formatCurrency } from "@/lib/ui/formatters";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { addGoalContribution, createGoal, deleteGoal, updateGoal } from "./actions";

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

function progressPercent(currentCents: number, targetAmountCents: number) {
  return targetAmountCents > 0 ? Math.min(100, Math.round((currentCents / targetAmountCents) * 100)) : 0;
}

function dateInputValue(value: string | null) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

function monthlyContributionSuggestion(goal: Awaited<ReturnType<typeof getGoals>>[number]) {
  if (!goal.deadline) return null;

  const missingCents = Math.max(0, goal.targetAmountCents - goal.currentCents);
  const today = new Date();
  const deadline = new Date(goal.deadline);
  const months = Math.max(
    1,
    (deadline.getUTCFullYear() - today.getUTCFullYear()) * 12 + deadline.getUTCMonth() - today.getUTCMonth() + 1
  );

  return Math.ceil(missingCents / months);
}

function contributionSuggestions(goal: Awaited<ReturnType<typeof getGoals>>[number]) {
  const monthlyCents = monthlyContributionSuggestion(goal);

  if (!monthlyCents) return null;

  return {
    weeklyCents: Math.ceil(monthlyCents / 4.345),
    monthlyCents,
    yearlyCents: monthlyCents * 12
  };
}

export default async function MetasPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const goals = await getGoals(session.user);
  const totalTargetCents = goals.reduce((total, goal) => total + goal.targetAmountCents, 0);
  const totalCurrentCents = goals.reduce((total, goal) => total + goal.currentCents, 0);
  const overallProgress = progressPercent(totalCurrentCents, totalTargetCents || 1);
  const completedGoals = goals.filter((goal) => progressPercent(goal.currentCents, goal.targetAmountCents) >= 100).length;

  return (
    <main className={surfaceClasses.page}>
      <PageHeader
        eyebrow="Metas financeiras"
        title="Cofrinhos"
        description="De destino para a grana antes que ela desapareca em compras aleatorias."
        helpAction={<HelpButton label="Como criar metas?" />}
        action={
          <Button asChild>
            <a href="#nova-meta">
              <Plus className="h-4 w-4" />
              Nova meta
            </a>
          </Button>
        }
      />

      <MetricGrid columns={3} className="mt-8">
        <MetricCard label="Total reservado" value={formatCurrency(totalCurrentCents)} description={`${overallProgress}% do objetivo total.`} tone="info" emphasis="strong" />
        <MetricCard label="Metas ativas" value={String(goals.length - completedGoals)} description="Objetivos ainda em andamento." tone="attention" />
        <MetricCard label="Cumpridas" value={String(completedGoals)} description="Metas que chegaram a 100%." tone="healthy" />
      </MetricGrid>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_30rem]">
        <div className="grid gap-4">
          {goals.length === 0 ? (
            <EmptyState
              description="Crie uma meta para acompanhar progresso, aportes e quanto falta guardar."
              eyebrow="Nenhum cofrinho criado ainda."
              icon={PiggyBank}
              title="Bora dar um destino decente pra sua grana?"
              action={
                <Button asChild variant="secondary">
                  <a href="#nova-meta">
                    Criar primeira meta
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              }
            />
          ) : (
            goals.map((goal) => {
              const percent = progressPercent(goal.currentCents, goal.targetAmountCents);
              const missingCents = Math.max(0, goal.targetAmountCents - goal.currentCents);
              const suggestions = contributionSuggestions(goal);

              return (
                <article key={goal.id} className="rounded-lg border bg-card/80 p-5 shadow-xl shadow-black/10">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-accent/40 bg-accent/10 text-accent">
                        <Target className="h-6 w-6" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl font-semibold tracking-normal">{goal.name}</h2>
                          <StatusBadge tone={percent >= 100 ? "healthy" : "info"}>{percent}% concluido</StatusBadge>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {formatCurrency(goal.currentCents)} de {formatCurrency(goal.targetAmountCents)}. Faltam {formatCurrency(missingCents)}.
                        </p>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      {goal.deadline ? <p className="text-sm text-muted-foreground">Prazo {dateFormatter.format(new Date(goal.deadline))}</p> : null}
                      <strong className="mt-1 block text-2xl font-semibold">{formatCurrency(goal.targetAmountCents)}</strong>
                    </div>
                  </div>

                  <AnimatedProgressBar value={percent} className="mt-5" />

                  {suggestions ? (
                    <div className="mt-5 rounded-md border bg-background/45 p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-secondary">
                        <TrendingUp className="h-4 w-4" />
                        Aportes recomendados para atingir a meta
                      </p>
                      <div className="mt-4 grid gap-3 md:grid-cols-3">
                        <div>
                          <p className="text-xs uppercase text-muted-foreground">Por semana</p>
                          <strong className="mt-1 block text-lg text-secondary">{formatCurrency(suggestions.weeklyCents)}</strong>
                        </div>
                        <div>
                          <p className="text-xs uppercase text-muted-foreground">Por mes</p>
                          <strong className="mt-1 block text-lg text-secondary">{formatCurrency(suggestions.monthlyCents)}</strong>
                        </div>
                        <div>
                          <p className="text-xs uppercase text-muted-foreground">Por ano</p>
                          <strong className="mt-1 block text-lg text-secondary">{formatCurrency(suggestions.yearlyCents)}</strong>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <form action={addGoalContribution} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <input name="goalId" type="hidden" value={goal.id} />
                      <label className="grid gap-2 text-sm">
                        <span className="font-medium text-foreground">Aporte</span>
                        <input className={inputClassName} inputMode="decimal" name="amount" placeholder="R$ 100,00" required type="text" />
                      </label>
                      <input name="contributedAt" type="hidden" value={todayInputValue()} />
                      <Button type="submit">Adicionar</Button>
                    </form>

                    <form action={deleteGoal}>
                      <input name="goalId" type="hidden" value={goal.id} />
                      <Button aria-label={`Remover ${goal.name}`} className="h-10 w-10 p-0" type="submit" variant="ghost">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </form>
                  </div>

                  <form action={updateGoal} className="mt-5 grid gap-3 rounded-md border bg-background/45 p-3 md:grid-cols-4">
                    <input name="goalId" type="hidden" value={goal.id} />
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-foreground">Objetivo</span>
                      <input className={inputClassName} defaultValue={(goal.targetAmountCents / 100).toFixed(2).replace(".", ",")} name="targetAmount" type="text" />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-foreground">Guardado</span>
                      <input className={inputClassName} defaultValue={(goal.currentCents / 100).toFixed(2).replace(".", ",")} name="currentAmount" type="text" />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-foreground">Prazo</span>
                      <input className={inputClassName} defaultValue={dateInputValue(goal.deadline)} name="deadline" type="date" />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-foreground">Prioridade</span>
                      <input className={inputClassName} defaultValue={goal.priority} max={5} min={0} name="priority" type="number" />
                    </label>
                    <div className="md:col-span-4">
                      <Button type="submit" variant="secondary">
                        Atualizar meta
                      </Button>
                    </div>
                  </form>
                </article>
              );
            })
          )}
        </div>

        <ActionPanel
          id="nova-meta"
          eyebrow="Nova meta"
          title="Criar cofrinho"
          description="Defina um objetivo e acompanhe o caminho ate la."
        >
          <form action={createGoal} className="grid gap-5">
            <div className="flex items-center gap-3 rounded-md border bg-background/45 p-3 text-sm text-muted-foreground">
              <Goal className="h-5 w-5 shrink-0 text-accent" />
              O valor reservado sai da grana livre para dar destino ao dinheiro antes do impulso.
            </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-foreground">Nome</span>
            <input className={inputClassName} name="name" placeholder="Reserva de emergencia" required type="text" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Objetivo</span>
              <input className={inputClassName} inputMode="decimal" name="targetAmount" placeholder="R$ 5.000,00" required type="text" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Ja guardado</span>
              <input className={inputClassName} defaultValue="0,00" inputMode="decimal" name="currentAmount" type="text" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Prazo</span>
              <input className={inputClassName} name="deadline" type="date" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Prioridade</span>
              <input className={inputClassName} defaultValue={1} max={5} min={0} name="priority" type="number" />
            </label>
          </div>

          <Button className="h-13 text-base" type="submit">
            <WalletCards className="h-4 w-4" />
            Salvar meta
          </Button>

          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <CircleDollarSign className="h-4 w-4 text-primary" />
            Metas ajudam a separar dinheiro antes do gasto.
          </p>
          </form>
        </ActionPanel>
      </section>
    </main>
  );
}
