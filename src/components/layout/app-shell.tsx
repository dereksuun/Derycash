import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background/60 xl:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}
