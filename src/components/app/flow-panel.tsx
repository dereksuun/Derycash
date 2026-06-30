import { cn } from "@/lib/utils";

export type FlowPanelItem = {
  label: string;
  value: string;
  percent: number;
  tone?: "primary" | "secondary" | "accent" | "danger" | "warning";
};

const toneClasses: Record<NonNullable<FlowPanelItem["tone"]>, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
  danger: "bg-destructive",
  warning: "bg-amber-300"
};

type FlowPanelProps = {
  title: string;
  eyebrow?: string;
  items: FlowPanelItem[];
  className?: string;
};

export function FlowPanel({ title, eyebrow, items, className }: FlowPanelProps) {
  return (
    <div className={cn("rounded-lg border bg-card/80 p-5", className)}>
      {eyebrow ? <p className="text-sm font-medium text-secondary">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-normal">{title}</h2>
      <div className="mt-5 grid gap-4">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">Sem dados suficientes para montar o fluxo.</p>
        ) : (
          items.map((item) => (
            <div key={item.label} className="grid gap-2">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-foreground">{item.label}</span>
                <strong>{item.value}</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", toneClasses[item.tone ?? "primary"])}
                  style={{ width: `${Math.max(2, Math.min(100, item.percent))}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
