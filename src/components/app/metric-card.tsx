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
};

export function MetricCard({ label, value, description, tone = "neutral", badge, className, ...props }: MetricCardProps) {
  return (
    <article className={cn(surfaceClasses.card, "transition-colors hover:border-primary/40", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        {badge ? <StatusBadge tone={tone}>{badge}</StatusBadge> : null}
      </div>
      <strong className="mt-3 block text-2xl font-semibold tracking-normal">{value}</strong>
      {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}
    </article>
  );
}
