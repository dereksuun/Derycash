import type { HTMLAttributes, ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { surfaceClasses } from "@/lib/ui/tokens";

type ErrorStateProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
  action?: ReactNode;
};

export function ErrorState({
  title = "Nao conseguimos carregar agora",
  description = "Confira a conexao ou tente novamente em alguns instantes.",
  action,
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div className={cn(surfaceClasses.dashedCard, "border-destructive/40 bg-destructive/10", className)} {...props}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
          {action ? <div className="mt-4">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}
