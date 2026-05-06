"use client";

import {
  BarChart3,
  Filter,
  Home,
  LineChart,
  Megaphone,
  Network,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "overview", label: "Overview", icon: Home, active: true },
  { id: "funnel", label: "Funnel", icon: Filter },
  { id: "channels", label: "Channels", icon: Network },
  { id: "timeseries", label: "Performance", icon: LineChart },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "journey", label: "Journeys", icon: Users },
  { id: "insights", label: "Insights", icon: Sparkles },
];

const secondary = [
  { id: "audiences", label: "Audiences", icon: Users },
  { id: "budget", label: "Budget", icon: Wallet },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex sticky top-0 h-screen w-60 shrink-0 flex-col border-r border-border/60 px-4 py-5">
      <div className="flex items-center gap-2 px-2 pb-6">
        <div className="relative h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30">
          <div className="absolute inset-1 rounded-lg bg-background/50 backdrop-blur" />
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-foreground">
            P
          </div>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight">Pulse</span>
          <span className="text-[10px] text-muted-foreground">
            Attribution Cloud
          </span>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        <div className="px-2 pb-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          Workspace
        </div>
        {sections.map(({ id, label, icon: Icon, active }) => (
          <a
            key={id}
            href={`#${id}`}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors",
              active
                ? "bg-foreground/[0.06] text-foreground"
                : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground"
            )}
          >
            <Icon
              className={cn(
                "h-4 w-4 transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            />
            {label}
          </a>
        ))}
      </nav>

      <nav className="mt-6 flex flex-col gap-0.5">
        <div className="px-2 pb-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          Tools
        </div>
        {secondary.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground transition-colors text-left"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl glass p-4">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Live refresh
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
          Numbers refresh every 5s when{" "}
          <span className="text-foreground/80">Live</span> is on.
        </p>
      </div>
    </aside>
  );
}
