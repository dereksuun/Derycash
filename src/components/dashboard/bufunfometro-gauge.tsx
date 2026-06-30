"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { animate } from "animejs";
import { Activity, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BufunfometroGaugeProps = {
  freeMoneyCents: number;
  expectedIncomeCents: number;
  risk: "SAFE" | "ATTENTION" | "DANGEROUS" | "CHAOTIC";
  action?: ReactNode;
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0
});

const riskCopy: Record<BufunfometroGaugeProps["risk"], { label: string; tone: string; message: string }> = {
  SAFE: {
    label: "Respirando bem",
    tone: "text-primary",
    message: "A grana ainda tem margem para escolhas conscientes."
  },
  ATTENTION: {
    label: "Olho vivo",
    tone: "text-secondary",
    message: "Ainda cabe, mas cada gasto novo precisa passar pelo crivo."
  },
  DANGEROUS: {
    label: "Apertado",
    tone: "text-amber-300",
    message: "A fatura esta puxando o mes para baixo."
  },
  CHAOTIC: {
    label: "Sobrevivencia",
    tone: "text-destructive",
    message: "Melhor segurar novas compras ate reorganizar o fluxo."
  }
};

function getValueSizeClass(value: string) {
  const compactLength = value.replace(/\s/g, "").length;

  if (compactLength > 13) {
    return "text-lg";
  }

  if (compactLength > 10) {
    return "text-xl";
  }

  return "text-2xl";
}

export function BufunfometroGauge({ freeMoneyCents, expectedIncomeCents, risk, action }: BufunfometroGaugeProps) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);
  const ratio = expectedIncomeCents > 0 ? Math.max(0, Math.min(1, freeMoneyCents / expectedIncomeCents)) : 0;
  const displayValue = useMemo(() => currencyFormatter.format(freeMoneyCents / 100), [freeMoneyCents]);
  const circumference = 2 * Math.PI * 72;
  const riskDetails = riskCopy[risk];

  useEffect(() => {
    const progress = progressRef.current;
    const value = valueRef.current;
    const animated = { amount: 0 };

    if (progress) {
      animate(progress, {
        strokeDashoffset: [circumference, circumference * (1 - ratio)],
        duration: 900,
        ease: "outExpo"
      });
    }

    if (value) {
      animate(animated, {
        amount: freeMoneyCents / 100,
        duration: 900,
        ease: "outExpo",
        onUpdate: () => {
          value.textContent = currencyFormatter.format(animated.amount);
        }
      });
    }
  }, [circumference, freeMoneyCents, ratio]);

  return (
    <section className="relative overflow-hidden rounded-lg border border-secondary/30 bg-gradient-to-br from-secondary/10 via-card to-accent/15 p-6 shadow-2xl shadow-black/25">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary via-secondary to-accent" />
      <div className="absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative z-10 grid gap-8 xl:grid-cols-[16rem_minmax(0,1fr)_18rem] xl:items-center">
        <div className="relative mx-auto h-56 w-56 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 192 192" aria-hidden="true">
            <circle cx="96" cy="96" fill="none" r="72" stroke="hsl(var(--muted))" strokeWidth="18" />
            <circle
              ref={progressRef}
              cx="96"
              cy="96"
              fill="none"
              r="72"
              stroke="url(#grana-gauge)"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              strokeLinecap="round"
              strokeWidth="18"
            />
            <defs>
              <linearGradient id="grana-gauge" x1="24" x2="168" y1="96" y2="96">
                <stop stopColor="hsl(var(--primary))" />
                <stop offset="0.55" stopColor="hsl(var(--secondary))" />
                <stop offset="1" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center px-8 text-center">
            <div className="min-w-0 max-w-36">
              <span
                ref={valueRef}
                className={cn("block whitespace-nowrap font-semibold leading-none tracking-normal tabular-nums", getValueSizeClass(displayValue))}
              >
                {displayValue}
              </span>
              <span className="mx-auto mt-2 block max-w-28 text-xs leading-4 text-muted-foreground">grana livre agora</span>
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <Activity className="h-4 w-4" />
            Resultado financeiro
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal md:text-4xl">Quanto da grana ainda respira?</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">{riskDetails.message}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className={cn("rounded-md border border-primary/25 bg-primary/10 px-3 py-2 text-sm font-medium", riskDetails.tone)}>
              {riskDetails.label}
            </span>
            <span className="rounded-md border bg-background/50 px-3 py-2 text-sm text-muted-foreground">
              {Math.round(ratio * 100)}% da renda prevista livre
            </span>
          </div>
        </div>

        <div className="grid justify-items-center gap-4 text-center">
          <div className="grid h-32 w-32 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-2xl shadow-primary/10">
            <Activity className="h-20 w-20" />
          </div>
          {action ?? (
            <Button asChild variant="secondary">
              <a href="#calculo-grana-livre">
                <Calculator className="h-4 w-4" />
                Entender calculo
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
