"use client";

import { Coins, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { appNavItems } from "./navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r bg-background/80 px-4 py-5 backdrop-blur xl:block">
      <div className="flex h-full flex-col">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Coins className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-semibold">Derycash</span>
            <span className="block text-xs text-muted-foreground">Financas sem planilha</span>
          </span>
        </Link>

        <nav className="mt-8 grid gap-1" aria-label="Navegacao principal">
          {appNavItems.map((item) => {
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
        </nav>

        <div className="mt-auto grid gap-4">
          <div className="rounded-lg border bg-card/80 p-4">
            <p className="text-xs font-medium uppercase text-secondary">Dica rapida</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Comece pela grana livre agora; os detalhes ficam nas telas de apoio.
            </p>
          </div>

          <Button variant="secondary" type="button" onClick={() => void signOut({ callbackUrl: "/login" })}>
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </div>
    </aside>
  );
}
