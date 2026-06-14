import { redirect } from "next/navigation";
import { Banknote, CalendarDays, PiggyBank, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { auth } from "@/auth";
import { PageHeader } from "@/components/app/page-header";
import { SectionCard } from "@/components/app/section-card";
import { HelpButton } from "@/components/help/help-button";
import { InlineHelpText } from "@/components/help/inline-help-text";
import { Button } from "@/components/ui/button";
import { focusRingClasses, surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";
import { saveFinancialProfile } from "./actions";

const currencyFields = [
  {
    name: "monthlyIncome",
    label: "Renda mensal liquida",
    defaultValue: "4000,00",
    helper: "O valor que costuma entrar no mes, ja sem descontos."
  },
  {
    name: "monthlySavingGoal",
    label: "Meta mensal para guardar",
    defaultValue: "1000,00",
    helper: "Quanto voce quer tirar da grana livre para metas."
  },
  {
    name: "safetyMargin",
    label: "Reserva de imprevistos",
    defaultValue: "300,00",
    helper: "Um valor que o app preserva para evitar susto no mes."
  }
];

const paymentFields = [
  {
    name: "mainPaymentDay",
    label: "Dia do salario",
    defaultValue: 5,
    min: 1,
    max: 31,
    helper: "Usamos essa data para prever sua proxima entrada."
  },
  {
    name: "advancePaymentDay",
    label: "Dia do adiantamento",
    defaultValue: 20,
    min: 1,
    max: 31,
    helper: "Se nao existir adiantamento, mantenha uma data aproximada."
  },
  {
    name: "mainPaymentPercent",
    label: "Percentual do salario",
    defaultValue: 60,
    min: 0,
    max: 100,
    helper: "Quanto da renda costuma cair no pagamento principal."
  },
  {
    name: "advancePaymentPercent",
    label: "Percentual do adiantamento",
    defaultValue: 40,
    min: 0,
    max: 100,
    helper: "A outra parte da renda que entra antes do fechamento do mes."
  }
];

const inputClassName = cn(
  "h-11 rounded-md border bg-background px-3 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground",
  focusRingClasses
);

type CurrencyField = (typeof currencyFields)[number];
type PaymentField = (typeof paymentFields)[number];

function CurrencyInput({ field }: { field: CurrencyField }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-foreground">{field.label}</span>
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
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-foreground">{field.label}</span>
      <input
        className={inputClassName}
        defaultValue={field.defaultValue}
        max={field.max}
        min={field.min}
        name={field.name}
        type="number"
      />
      <span className="text-xs leading-5 text-muted-foreground">{field.helper}</span>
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
      <PageHeader
        eyebrow="Perfil financeiro"
        title="Monte sua base de calculo"
        description="Informe quanto entra, quando voce recebe e quanto quer preservar. Esses dados alimentam a grana livre agora no dashboard."
        helpAction={<HelpButton label="Ajuda do perfil" />}
      />

      <form action={saveFinancialProfile} className="mt-8 grid gap-6">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="grid gap-6">
            <SectionCard
              eyebrow="Passo 1"
              title="Quanto entra por mes?"
              description="Comece pela renda principal e pelos valores que devem ficar reservados."
              action={<Banknote aria-hidden="true" className="h-5 w-5 text-secondary" />}
            >
              <div className="grid gap-4 lg:grid-cols-3">
                {currencyFields.map((field) => (
                  <CurrencyInput field={field} key={field.name} />
                ))}
              </div>
            </SectionCard>

            <SectionCard
              eyebrow="Passo 2"
              title="Quando voce recebe?"
              description="Essas datas ajudam o Derycash a entender o ritmo do mes e a proxima entrada."
              action={<CalendarDays aria-hidden="true" className="h-5 w-5 text-secondary" />}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {paymentFields.map((field) => (
                  <NumberInput field={field} key={field.name} />
                ))}
              </div>
            </SectionCard>

            <SectionCard
              eyebrow="Passo 3"
              title="Beneficios entram no calculo?"
              description="Marque apenas o que voce realmente quer considerar na leitura mensal."
              action={<PiggyBank aria-hidden="true" className="h-5 w-5 text-secondary" />}
            >
              <div className="grid gap-3 md:grid-cols-2">
                <label className="flex min-h-20 items-start gap-3 rounded-md border bg-background p-4 text-sm">
                  <input className="mt-1" name="includeMealVoucher" type="checkbox" />
                  <span>
                    <strong className="block font-medium text-foreground">Vale-alimentacao</strong>
                    <span className="mt-1 block text-muted-foreground">Inclui o beneficio no calculo da sua grana disponivel.</span>
                  </span>
                </label>
                <label className="flex min-h-20 items-start gap-3 rounded-md border bg-background p-4 text-sm">
                  <input className="mt-1" name="includeTransportVoucher" type="checkbox" />
                  <span>
                    <strong className="block font-medium text-foreground">Vale-transporte</strong>
                    <span className="mt-1 block text-muted-foreground">Considera transporte como parte da previsao mensal.</span>
                  </span>
                </label>
              </div>
            </SectionCard>
          </div>

          <aside className="grid content-start gap-6">
            <SectionCard
              title="Como isso vira grana livre"
              description="O dashboard cruza esses dados com contas, fatura, gastos e metas."
              action={<ShieldCheck aria-hidden="true" className="h-5 w-5 text-secondary" />}
            >
              <ol className="grid gap-3 text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">1. Renda prevista</strong>
                  <span className="mt-1 block">Mostra o que deve entrar no mes.</span>
                </li>
                <li>
                  <strong className="text-foreground">2. Valor reservado</strong>
                  <span className="mt-1 block">Soma meta mensal e reserva de imprevistos.</span>
                </li>
                <li>
                  <strong className="text-foreground">3. Grana livre agora</strong>
                  <span className="mt-1 block">Mostra o que sobra depois dos compromissos.</span>
                </li>
              </ol>
            </SectionCard>

            <SectionCard
              eyebrow="Configuracoes avancadas"
              title="Ciclo financeiro"
              description="Use se seu mes financeiro nao comeca no dia 1."
              action={<SlidersHorizontal aria-hidden="true" className="h-5 w-5 text-secondary" />}
            >
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Dia em que o ciclo comeca</span>
                <input
                  className={inputClassName}
                  defaultValue={1}
                  max={31}
                  min={1}
                  name="cycleStartDay"
                  type="number"
                />
                <span className="text-xs leading-5 text-muted-foreground">
                  Ajuste apenas se voce organiza o mes a partir de outra data.
                </span>
              </label>
            </SectionCard>
          </aside>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border bg-card/80 p-4 sm:flex-row sm:items-center sm:justify-between">
          <InlineHelpText className="max-w-2xl">
            Voce pode editar esse perfil depois em configuracoes. Salvar agora libera o dashboard com a sua leitura mensal.
          </InlineHelpText>
          <Button className="sm:self-start" type="submit">
            Salvar perfil financeiro
          </Button>
        </div>
      </form>
    </main>
  );
}
