import { HelpCircle } from "lucide-react";
import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";

type HelpButtonProps = Omit<ButtonProps, "children" | "variant"> & {
  label?: string;
  href?: string;
};

export function HelpButton({ label = "Como usar", href, ...props }: HelpButtonProps) {
  if (href) {
    return (
      <Button asChild variant="secondary">
        <Link href={href}>
          <HelpCircle className="h-4 w-4" />
          {label}
        </Link>
      </Button>
    );
  }

  return (
    <Button type="button" variant="secondary" {...props}>
      <HelpCircle className="h-4 w-4" />
      {label}
    </Button>
  );
}
