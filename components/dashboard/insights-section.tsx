"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Lightbulb,
  Sparkles,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import type { Insight, InsightSeverity } from "@/features/attribution/types";
import { cn } from "@/lib/utils";

interface InsightsSectionProps {
  insights: Insight[];
}

const SEVERITY_STYLE: Record<
  InsightSeverity,
  { accent: string; bg: string; icon: LucideIcon }
> = {
  positive: {
    accent: "bg-secondary",
    bg: "bg-secondary/10 text-secondary",
    icon: TrendingUp,
  },
  warning: {
    accent: "bg-warning",
    bg: "bg-warning/10 text-warning",
    icon: AlertTriangle,
  },
  neutral: {
    accent: "bg-primary",
    bg: "bg-primary/10 text-primary",
    icon: Lightbulb,
  },
};

export function InsightsSection({ insights }: InsightsSectionProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <SectionHeader
          icon={<Sparkles className="h-4 w-4" />}
          title="Auto Insights"
          description="Generated from current dataset"
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-2.5">
        {insights.map((insight, idx) => {
          const style = SEVERITY_STYLE[insight.severity];
          const Icon = style.icon;
          const isWarning = insight.severity === "warning";
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="group relative overflow-hidden rounded-xl border border-border/40 bg-foreground/[0.02] p-3 hover:bg-foreground/[0.04] transition-colors"
            >
              <div
                className={cn(
                  "absolute inset-y-0 left-0 w-0.5 rounded-l-xl",
                  style.accent
                )}
              />
              <div className="flex items-start gap-2.5 pl-1">
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                    style.bg
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-medium leading-tight">
                      {insight.title}
                    </div>
                    {insight.metric && (
                      <span
                        className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular-nums",
                          style.bg
                        )}
                      >
                        {insight.metric}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {insight.body}
                  </p>
                </div>
              </div>
              {isWarning && (
                <div className="absolute -right-2 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-warning/10 blur-2xl" />
              )}
            </motion.div>
          );
        })}

        {insights.length === 0 && (
          <div className="rounded-xl border border-dashed border-border/60 p-6 text-center text-xs text-muted-foreground">
            No insights to show — try widening the date range.
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export { TrendingDown };
