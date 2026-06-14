"use client";

import { HelpCircle, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { appNavItems, getActiveNavItem } from "./navigation";

export function Topbar() {
  const pathname = usePathname();
  const activeItem = getActiveNavItem(pathname);

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="flex min-h-20 flex-col gap-3 px-4 py-4 md:px-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-card xl:hidden">
            <Menu className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase text-secondary">{activeItem.label}</p>
            <h1 className="mt-1 truncate text-2xl font-semibold tracking-normal">{activeItem.label}</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{activeItem.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary">
            <HelpCircle className="h-4 w-4" />
            Como usar
          </Button>
          {activeItem.href !== "/dashboard" ? (
            <Button asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : null}
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t px-4 py-2 xl:hidden" aria-label="Navegacao principal">
        {appNavItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isActive && "bg-primary/10 text-primary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
