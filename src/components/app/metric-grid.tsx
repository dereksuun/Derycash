import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MetricGridProps = {
  children: ReactNode;
  columns?: 3 | 4;
  className?: string;
};

export function MetricGrid({ children, columns = 3, className }: MetricGridProps) {
  return (
    <section
      className={cn(
        "grid gap-4",
        columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4",
        className
      )}
    >
      {children}
    </section>
  );
}
