"use client";

import * as React from "react";
import { Activity, Calendar, Download, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Attribution, DateRange } from "@/features/attribution/types";
import { cn } from "@/lib/utils";

interface TopbarProps {
  dateRange: DateRange;
  onDateRangeChange: (value: DateRange) => void;
  attribution: Attribution;
  onAttributionChange: (value: Attribution) => void;
  live: boolean;
  onLiveChange: (value: boolean) => void;
  onExport: () => void;
  exporting: boolean;
}

export function Topbar({
  dateRange,
  onDateRangeChange,
  attribution,
  onAttributionChange,
  live,
  onLiveChange,
  onExport,
  exporting,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex flex-col gap-3 border-b border-border/60 bg-background/40 px-4 py-3 backdrop-blur-xl md:px-6 md:py-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight md:text-xl">
              Marketing Attribution
            </h1>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider transition-colors",
                live
                  ? "bg-secondary/15 text-secondary"
                  : "bg-foreground/[0.06] text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  live ? "bg-secondary live-dot" : "bg-muted-foreground/50"
                )}
              />
              {live ? "Live" : "Idle"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Funnel intelligence across channels, campaigns, and customer journeys.
          </p>
        </div>

        <div className="hidden md:flex items-center gap-1.5 rounded-xl border border-border/60 bg-foreground/[0.03] px-2.5 py-1.5 text-xs text-muted-foreground">
          <Search className="h-3.5 w-3.5" />
          <span>Search campaigns, channels…</span>
          <kbd className="ml-2 rounded-md border border-border/70 bg-background/40 px-1.5 py-0.5 text-[10px]">
            ⌘K
          </kbd>
        </div>

        <ThemeToggle />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Tabs
          value={attribution}
          onValueChange={(v) => onAttributionChange(v as Attribution)}
        >
          <TabsList>
            <TabsTrigger value="first">First-touch</TabsTrigger>
            <TabsTrigger value="last">Last-touch</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
          <Select
            value={dateRange}
            onValueChange={(v) => onDateRangeChange(v as DateRange)}
          >
            <SelectTrigger className="h-8 w-[120px] rounded-lg text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-foreground/[0.03] px-3 py-1.5">
          <Activity
            className={cn(
              "h-3.5 w-3.5 transition-colors",
              live ? "text-secondary" : "text-muted-foreground"
            )}
          />
          <span className="text-xs font-medium">Live</span>
          <Switch checked={live} onCheckedChange={onLiveChange} />
        </div>

        <div className="ml-auto">
          <Button
            variant="glass"
            size="sm"
            onClick={onExport}
            disabled={exporting}
          >
            <Download className="h-3.5 w-3.5" />
            {exporting ? "Exporting…" : "Export"}
          </Button>
        </div>
      </div>
    </header>
  );
}
