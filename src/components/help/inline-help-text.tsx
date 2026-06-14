import type { HTMLAttributes } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

type InlineHelpTextProps = HTMLAttributes<HTMLParagraphElement>;

export function InlineHelpText({ className, children, ...props }: InlineHelpTextProps) {
  return (
    <p className={cn("flex gap-2 text-sm leading-6 text-muted-foreground", className)} {...props}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
      <span>{children}</span>
    </p>
  );
}
