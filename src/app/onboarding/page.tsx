import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Banknote,
  BusFront,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  Info,
  Salad,
  ShieldCheck,
  SlidersHorizontal,
  WalletCards,
  type LucideIcon
} from "lucide-react";
import { auth } from "@/auth";
import { InlineHelpText } from "@/components/help/inline-help-text";
import { Button } from "@/components/ui/button";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { saveFinancialProfile } from "./actions";

const currencyFields = [
  {
    name: "monthlyIncome",
    label: "Renda mensal liquida",
    defaultValue: "R$ 4.000,00",
    helper: "Valor que cai na sua conta todos os meses."
  },
  {
    name: "monthlySavingGoal",
    label: "Meta mensal para guardar",
    defaultValue: "R$ 1.000,00",
    helper: "Quanto voce quer reservar todos os meses."
  },
  {
    name: "safetyMargin",
    label: "Reserva de imprevistos",
    defaultValue: "R$ 300,00",
    helper: "Quanto deseja manter guardado para emergencias."
  }
];

const paymentFields = [
  {
    name: "mainPaymentDay",
    label: "Dia do salario",
    defaultValue: 5,
    min: 1,
    max: 31,
    helper: "Organiza sua proxima entrada."
  },
  {
    name: "advancePaymentDay",
    label: "Dia do adiantamento",
    defaultValue: 20,
    min: 1,
    max: 31,
    helper: "Ajuste se voce recebe uma parte antes."
  },
  {
    name: "mainPaymentPercent",
    label: "Percentual do salario",
    defaultValue: 60,
    min: 0,
    max: 100,
    helper: "Parte da renda no salario."
  },
  {
    name: "advancePaymentPercent",
    label: "Percentual do adiantamento",
    defaultValue: 40,
    min: 0,
    max: 100,
    helper: "Parte da renda no adiantamento."
  }
];

const inputClassName = cn(
  "h-12 w-full rounded-md border bg-background/80 px-4 text-base text-foreground shadow-inner shadow-black/20 transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

type CurrencyField = (typeof currencyFields)[number];
type PaymentField = (typeof paymentFields)[number];

type StepShellProps = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone?: "primary" | "accent";
  children: ReactNode;
};

const stepToneClasses = {
  primary: "border-primary/30 bg-primary/10 text-primary shadow-primary/10",
  accent: "border-accent/30 bg-accent/10 text-accent shadow-accent/10"
};

function StepShell({ step, title, description, icon: Icon, tone = "primary", children }: StepShellProps) {
  return (
    <section className="grid gap-5 rounded-lg border bg-card/70 p-5 shadow-xl shadow-black/10 xl:grid-cols-[18rem_minmax(0,1fr)] xl:p-6">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "grid h-16 w-16 shrink-0 place-items-center rounded-full border shadow-2xl",
            stepToneClasses[tone]
          )}
        >
          <Icon className="h-8 w-8" />
        </span>
        <div>
          <h2 className="text-xl font-semibold tracking-normal">
            <span className={tone === "accent" ? "text-accent" : "text-primary"}>{step}.</span> {title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="min-w-0">{children}</div>
    </section>
  );
}

function CurrencyInput({ field }: { field: CurrencyField }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="flex items-center gap-2 font-medium text-foreground">
        {field.label}
        <Info className="h-3.5 w-3.5 text-muted-foreground" />
      </span>
      <input
        className={inputClassName}
        defaultValue={field.defaultValue}
        inputMode="decimal"
        name={field.name}
        placeholder="0,00"
        type="text"
      />
      <span className="text-xs leading-5 text-muted-foreground">{field.helper}</span>
    </label>
  );
}

function NumberInput({ field }: { field: PaymentField }) {
  const isPercent = field.name.includes("Percent");

  return (
    <label className="grid gap-2 text-sm">
      <span className="flex items-center gap-2 font-medium text-foreground">
        {field.label}
        <Info className="h-3.5 w-3.5 text-muted-foreground" />
      </span>
      <span className="relative">
        {!isPercent ? <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /> : null}
        <input
          className={cn(inputClassName, !isPercent && "pl-10", isPercent && "pr-10")}
          defaultValue={field.defaultValue}
          max={field.max}
          min={field.min}
          name={field.name}
          type="number"
        />
        {isPercent ? <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">%</span> : null}
      </span>
      <span className="text-xs leading-5 text-muted-foreground">{field.helper}</span>
    </label>
  );
}

function ToggleBenefit({
  icon: Icon,
  name,
  title,
  description
}: {
  icon: LucideIcon;
  name: string;
  title: string;
  description: string;
}) {
  return (
    <label className="group flex min-h-24 items-center gap-4 rounded-lg border bg-background/70 p-4 text-sm transition-colors hover:border-primary/40">
      <input className="peer sr-only" name={name} type="checkbox" />
      <span className="relative h-8 w-14 shrink-0 rounded-full border border-border bg-muted transition-colors after:absolute after:left-1 after:top-1 after:h-6 after:w-6 after:rounded-full after:bg-foreground after:transition-transform peer-checked:border-primary/50 peer-checked:bg-primary peer-checked:after:translate-x-6 peer-checked:after:bg-primary-foreground" />
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md border bg-primary/10 text-primary">
        <Icon className="h-7 w-7" />
      </span>
      <span>
        <strong className="block font-semibold text-foreground">{title}</strong>
        <span className="mt-1 block leading-6 text-muted-foreground">{description}</span>
      </span>
    </label>
  );
}

export default async function OnboardingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className={surfaceClasses.page}>
      <header className="grid gap-8 py-4 xl:grid-cols-[minmax(0,1fr)_24rem] xl:items-center">
        <div>
          <p className="flex items-center gap-3 text-sm font-medium text-secondary">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary">
              <WalletCards className="h-5 w-5" />
            </span>
            Onboarding financeiro
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-normal md:text-5xl">
            Configure sua realidade financeira
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Vamos personalizar seu plano para a sua vida. Sao poucos passos para entender melhor seu dinheiro e ajudar a tomar decisoes com confianca.
          </p>
        </div>

        <div className="hidden min-h-48 items-center justify-center xl:flex">
          <div className="relative grid h-40 w-40 place-items-center rounded-[2rem] border border-primary/30 bg-primary/10 text-primary shadow-2xl shadow-primary/20">
            <ClipboardCheck className="h-20 w-20" />
            <span className="absolute -right-4 bottom-6 grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-accent/15 text-accent">
              <ShieldCheck className="h-8 w-8" />
            </span>
          </div>
        </div>
      </header>

      <form action={saveFinancialProfile} className="mt-8 grid gap-6">
        <StepShell
          step="1"
          title="Quanto entra por mes"
          description="Conte pra gente sobre sua renda e quanto voce quer guardar."
          icon={Banknote}
        >
          <div className="grid gap-5 rounded-lg border bg-background/40 p-5 lg:grid-cols-3">
            {currencyFields.map((field) => (
              <CurrencyInput field={field} key={field.name} />
            ))}
          </div>
        </StepShell>

        <StepShell
          step="2"
          title="Quando voce recebe"
          description="A gente usa essas datas para organizar seu fluxo de caixa."
          icon={CalendarDays}
        >
          <div className="grid gap-5 rounded-lg border bg-background/40 p-5 lg:grid-cols-4">
            {paymentFields.map((field) => (
              <NumberInput field={field} key={field.name} />
            ))}
          </div>
          <InlineHelpText className="mt-4 rounded-md border border-secondary/20 bg-secondary/10 px-4 py-3 text-secondary">
            Esses percentuais definem como sua renda e distribuida entre o salario e o adiantamento.
          </InlineHelpText>
        </StepShell>

        <StepShell
          step="3"
          title="Quanto quer reservar"
          description="Ative os beneficios que fazem parte do seu dia a dia."
          icon={ShieldCheck}
          tone="accent"
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <ToggleBenefit
              icon={Salad}
              name="includeMealVoucher"
              title="Incluir vale-alimentacao no calculo"
              description="Considera o valor do seu vale-alimentacao no calculo da sua renda disponivel."
            />
            <ToggleBenefit
              icon={BusFront}
              name="includeTransportVoucher"
              title="Incluir vale-transporte no calculo"
              description="Considera o valor do seu vale-transporte no calculo da sua renda disponivel."
            />
          </div>
        </StepShell>

        <details className="group rounded-lg border bg-card/70 p-5 shadow-xl shadow-black/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border bg-muted text-muted-foreground">
                <SlidersHorizontal className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xl font-semibold tracking-normal">Configuracoes avancadas</span>
                <span className="mt-1 block text-sm text-muted-foreground">Ajuste opcional: inicio do ciclo e outras preferencias.</span>
              </span>
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-5 max-w-xs">
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-foreground">Dia em que o ciclo comeca</span>
              <span className="relative">
                <input
                  className={cn(inputClassName, "pl-10")}
                  defaultValue={1}
                  max={31}
                  min={1}
                  name="cycleStartDay"
                  type="number"
                />
                <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </span>
              <span className="text-xs leading-5 text-muted-foreground">Ajuste apenas se voce organiza o mes a partir de outra data.</span>
            </label>
          </div>
        </details>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_24rem] sm:items-center">
          <InlineHelpText className="max-w-2xl">
            Suas informacoes sao seguras e utilizadas apenas para personalizar sua experiencia.
          </InlineHelpText>
          <Button className="h-14 text-base sm:justify-self-end" type="submit">
            Salvar perfil financeiro
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </form>
    </main>
  );
}
