"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { animate } from "animejs";
import { X } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AppModalProps = {
  triggerLabel: string;
  triggerIcon?: ReactNode;
  title: string;
  description?: string;
  eyebrow?: string;
  children: ReactNode;
  triggerVariant?: ButtonProps["variant"];
  triggerClassName?: string;
  size?: "md" | "lg" | "xl";
};

const sizeClasses = {
  md: "max-w-xl",
  lg: "max-w-2xl",
  xl: "max-w-4xl"
};

export function AppModal({
  triggerLabel,
  triggerIcon,
  triggerVariant,
  triggerClassName,
  title,
  description,
  eyebrow,
  children,
  size = "lg"
}: AppModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const overlay = overlayRef.current;
    const panel = panelRef.current;

    const overlayAnimation = overlay
      ? animate(overlay, {
          opacity: [0, 1],
          duration: 180,
          ease: "outQuad"
        })
      : null;
    const panelAnimation = panel
      ? animate(panel, {
          opacity: [0, 1],
          translateY: [18, 0],
          scale: [0.98, 1],
          duration: 420,
          ease: "outExpo"
        })
      : null;

    return () => {
      overlayAnimation?.revert();
      panelAnimation?.revert();
    };
  }, [isOpen]);

  return (
    <>
      <Button className={triggerClassName} type="button" variant={triggerVariant} onClick={() => setIsOpen(true)}>
        {triggerIcon}
        {triggerLabel}
      </Button>

      {isOpen ? (
        <div ref={overlayRef} className="fixed inset-0 z-50 grid place-items-center bg-background/80 px-4 py-6 opacity-0 backdrop-blur-sm" role="presentation">
          <section
            ref={panelRef}
            aria-labelledby={titleId}
            aria-modal="true"
            className={cn("max-h-[min(46rem,calc(100vh-3rem))] w-full overflow-hidden rounded-lg border bg-card opacity-0 shadow-2xl shadow-black/40", sizeClasses[size])}
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
              <div className="min-w-0">
                {eyebrow ? <p className="text-sm font-medium text-secondary">{eyebrow}</p> : null}
                <h2 id={titleId} className="mt-1 text-2xl font-semibold tracking-normal">
                  {title}
                </h2>
                {description ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p> : null}
              </div>
              <Button className="h-9 w-9 shrink-0 px-0" type="button" variant="ghost" onClick={() => setIsOpen(false)} aria-label="Fechar modal">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="max-h-[calc(min(46rem,calc(100vh-3rem))-7rem)] overflow-y-auto px-5 py-5">{children}</div>
          </section>
        </div>
      ) : null}
    </>
  );
}
