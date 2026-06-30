"use client";

import { Coins, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { appNavSections } from "./navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r bg-background/80 px-4 py-5 backdrop-blur xl:block">
      <div className="flex h-full min-h-0 flex-col">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Coins className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-semibold">Derycash</span>
            <span className="block text-xs text-muted-foreground">Financas sem planilha</span>
          </span>
        </Link>

        <nav className="mt-7 grid min-h-0 flex-1 gap-5 overflow-y-auto pr-1" aria-label="Navegacao principal">
          {appNavSections.map((section) => (
            <div key={section.label} className="grid gap-1">
              <p className="px-3 text-[0.68rem] font-semibold uppercase tracking-normal text-muted-foreground/70">
                {section.label}
              </p>
              {section.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      isActive && "bg-primary/10 text-primary"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t pt-4">
          <div className="mb-3 rounded-lg border bg-card/80 p-3">
            <p className="text-xs font-medium uppercase text-secondary">Dica rapida</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Comece pela grana livre agora; os detalhes ficam nas telas de apoio.
            </p>
          </div>

          <Button className="w-full" variant="secondary" type="button" onClick={() => void signOut({ callbackUrl: "/login" })}>
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </div>
    </aside>
  );
}
