import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { surfaceClasses } from "@/lib/ui/tokens";
import { StatusBadge } from "./status-badge";
import type { StatusTone } from "@/lib/ui/status";

type MetricCardProps = HTMLAttributes<HTMLElement> & {
  label: string;
  value: ReactNode;
  description?: string;
  tone?: StatusTone;
  badge?: string;
  emphasis?: "normal" | "strong";
};

export function MetricCard({ label, value, description, tone = "neutral", badge, emphasis = "normal", className, ...props }: MetricCardProps) {
  return (
    <article
      className={cn(
        surfaceClasses.card,
        "transition-colors hover:border-primary/40",
        emphasis === "strong" && "border-primary/35 bg-primary/10",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        {badge ? <StatusBadge tone={tone}>{badge}</StatusBadge> : null}
      </div>
      <strong className={cn("mt-3 block font-semibold tracking-normal", emphasis === "strong" ? "text-3xl" : "text-2xl")}>
        {value}
      </strong>
      {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}
    </article>
  );
}
