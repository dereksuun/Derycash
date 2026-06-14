import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";
import { SectionCard } from "@/components/app/section-card";

type PageTutorialProps = {
  title?: string;
  description: string;
  steps?: string[];
  footer?: ReactNode;
};

export function PageTutorial({ title = "Como usar esta pagina", description, steps = [], footer }: PageTutorialProps) {
  return (
    <SectionCard className="border-secondary/30 bg-secondary/10">
      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-background text-secondary">
          <BookOpen className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
          {steps.length > 0 ? (
            <ol className="mt-4 grid gap-2 text-sm text-muted-foreground">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-2">
                  <span className="font-medium text-secondary">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          ) : null}
          {footer ? <div className="mt-4">{footer}</div> : null}
        </div>
      </div>
    </SectionCard>
  );
}
