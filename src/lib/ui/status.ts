export type StatusTone = "healthy" | "attention" | "danger" | "neutral" | "info";

export const statusToneClasses: Record<StatusTone, string> = {
  healthy: "border-primary/30 bg-primary/10 text-primary",
  attention: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  danger: "border-destructive/30 bg-destructive/10 text-destructive",
  neutral: "border-border bg-muted text-muted-foreground",
  info: "border-secondary/30 bg-secondary/10 text-secondary"
};
