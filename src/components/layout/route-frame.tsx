"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppShell } from "./app-shell";

const publicRoutes = ["/", "/login"];
const internalPrefixes = [
  "/dashboard",
  "/onboarding",
  "/rendas",
  "/contas",
  "/cartoes",
  "/gastos",
  "/metas",
  "/posso-gastar",
  "/investimentos",
  "/indicadores",
  "/relatorios",
  "/admin",
  "/configuracoes",
  "/trocar-senha"
];

type RouteFrameProps = {
  children: ReactNode;
};

export function RouteFrame({ children }: RouteFrameProps) {
  const pathname = usePathname();
  const isPublicRoute = publicRoutes.includes(pathname);
  const isInternalRoute = internalPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (isPublicRoute || !isInternalRoute) {
    return <>{children}</>;
  }

  return <AppShell>{children}</AppShell>;
}
