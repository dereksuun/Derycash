import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { statusToneClasses, type StatusTone } from "@/lib/ui/status";

type StatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: StatusTone;
};

export function StatusBadge({ tone = "neutral", className, children, ...props }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-md border px-2.5 text-xs font-medium",
        statusToneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
