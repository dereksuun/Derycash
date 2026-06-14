import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { surfaceClasses } from "@/lib/ui/tokens";

type SectionCardProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
};

export function SectionCard({
  eyebrow,
  title,
  description,
  action,
  className,
  children,
  ...props
}: SectionCardProps) {
  return (
    <section className={cn(surfaceClasses.subtleCard, className)} {...props}>
      {(eyebrow || title || description || action) && (
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            {eyebrow ? <p className="text-sm text-secondary">{eyebrow}</p> : null}
            {title ? <h2 className="mt-2 text-2xl font-semibold tracking-normal">{title}</h2> : null}
            {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}
