import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  helpAction?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, action, helpAction }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <p className="text-sm font-medium text-secondary">{eyebrow}</p> : null}
        <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">{title}</h1>
        {description ? <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">{description}</p> : null}
      </div>

      {(helpAction || action) && (
        <div className="flex shrink-0 flex-wrap gap-2">
          {helpAction}
          {action}
        </div>
      )}
    </header>
  );
}
