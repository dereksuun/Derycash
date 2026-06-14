import type { ReactNode } from "react";
import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  helpLabel?: string;
  onHelp?: () => void;
};

export function PageHeader({ eyebrow, title, description, action, helpLabel, onHelp }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <p className="text-sm font-medium text-secondary">{eyebrow}</p> : null}
        <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">{title}</h1>
        {description ? <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">{description}</p> : null}
      </div>

      {(helpLabel || action) && (
        <div className="flex shrink-0 flex-wrap gap-2">
          {helpLabel ? (
            <Button type="button" variant="secondary" onClick={onHelp}>
              <HelpCircle className="h-4 w-4" />
              {helpLabel}
            </Button>
          ) : null}
          {action}
        </div>
      )}
    </header>
  );
}
