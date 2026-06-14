import type { HTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { surfaceClasses } from "@/lib/ui/tokens";

type LoadingStateProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
};

export function LoadingState({
  title = "Carregando informacoes",
  description = "Estamos buscando os dados mais recentes para atualizar sua leitura.",
  className,
  ...props
}: LoadingStateProps) {
  return (
    <div className={cn(surfaceClasses.dashedCard, "grid place-items-center text-center", className)} {...props}>
      <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      <div className="mt-4">
        <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
