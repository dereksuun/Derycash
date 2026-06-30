import type { HTMLAttributes, ReactNode } from "react";
import { surfaceClasses } from "@/lib/ui/tokens";
import { cn } from "@/lib/utils";

type ActionPanelProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function ActionPanel({ eyebrow, title, description, children, className, ...props }: ActionPanelProps) {
  return (
    <aside className={cn(surfaceClasses.subtleCard, "h-fit p-5", className)} {...props}>
      {eyebrow ? <p className="text-sm font-medium text-secondary">{eyebrow}</p> : null}
      <h2 className="mt-2 text-xl font-semibold tracking-normal">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}
      <div className="mt-5">{children}</div>
    </aside>
  );
}
