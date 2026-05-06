import * as React from "react";
import { Sidebar } from "./sidebar";

interface DashboardShellProps {
  topbar: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({ topbar, children }: DashboardShellProps) {
  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        {topbar}
        <main className="flex-1 px-4 py-6 md:px-6 md:py-8">{children}</main>
      </div>
    </div>
  );
}
