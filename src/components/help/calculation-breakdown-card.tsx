import type { ReactNode } from "react";
import { Calculator } from "lucide-react";
import { SectionCard } from "@/components/app/section-card";
import { cn } from "@/lib/utils";

export type CalculationBreakdownItem = {
  label: string;
  value: ReactNode;
  operation?: "+" | "-" | "=";
  description?: string;
};

type CalculationBreakdownCardProps = {
  title?: string;
  description?: string;
  items: CalculationBreakdownItem[];
  footer?: ReactNode;
};

const operationTone = {
  "+": "text-primary",
  "-": "text-destructive",
  "=": "text-secondary"
};

export function CalculationBreakdownCard({
  title = "Entender calculo",
  description,
  items,
  footer
}: CalculationBreakdownCardProps) {
  return (
    <SectionCard className="border-secondary/30">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary">
          <Calculator className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
          {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}

          <div className="mt-5 grid gap-2">
            {items.map((item) => (
              <div key={item.label} className="rounded-md border bg-background p-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {item.operation ? (
                      <span className={cn("w-4 shrink-0 text-center font-semibold", operationTone[item.operation])}>
                        {item.operation}
                      </span>
                    ) : null}
                    <span className="truncate text-sm text-muted-foreground">{item.label}</span>
                  </div>
                  <strong className="shrink-0 text-sm">{item.value}</strong>
                </div>
                {item.description ? <p className="mt-2 text-xs text-muted-foreground">{item.description}</p> : null}
              </div>
            ))}
          </div>

          {footer ? <div className="mt-4 text-sm text-muted-foreground">{footer}</div> : null}
        </div>
      </div>
    </SectionCard>
  );
}
