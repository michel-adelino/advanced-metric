"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Filter, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatNumber, formatPercent } from "@/features/attribution/format";
import type { FunnelStage } from "@/features/attribution/types";

interface FunnelSectionProps {
  funnel: FunnelStage[];
}

export function FunnelSection({ funnel }: FunnelSectionProps) {
  const top = funnel[0]?.value ?? 1;

  return (
    <Card className="h-full">
      <CardHeader>
        <SectionHeader
          icon={<Filter className="h-4 w-4" />}
          title="Conversion Funnel"
          description="Stage-by-stage drop-off across 90 days"
        />
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <TooltipProvider delayDuration={150}>
            {funnel.map((stage, idx) => {
              const widthPct = (stage.value / top) * 100;
              const dropOff = stage.dropOffPct;
              const conversion = stage.conversionFromTopPct;

              const accent =
                idx === 0
                  ? "from-primary/40 to-primary/10"
                  : idx === funnel.length - 1
                  ? "from-secondary/40 to-secondary/10"
                  : dropOff > 40
                  ? "from-warning/40 to-warning/10"
                  : "from-primary/30 to-primary/5";

              return (
                <div key={stage.key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">
                        {stage.label}
                      </span>
                      {idx > 0 && (
                        <Badge
                          variant={dropOff > 40 ? "warning" : "muted"}
                          className="font-normal"
                        >
                          <TrendingDown className="h-3 w-3" />−{dropOff.toFixed(0)}%
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="tabular-nums text-foreground/90">
                        {formatNumber(stage.value, { compact: true })}
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="tabular-nums">
                        {formatPercent(conversion, 1)}
                      </span>
                    </div>
                  </div>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="group relative h-9 w-full overflow-hidden rounded-xl bg-foreground/[0.04] cursor-default">
                        <motion.div
                          className={cn(
                            "absolute inset-y-0 left-0 rounded-xl bg-gradient-to-r",
                            accent
                          )}
                          initial={{ width: 0 }}
                          animate={{ width: `${widthPct}%` }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-xl border border-white/10 dark:border-white/[0.06]"
                          initial={{ width: 0 }}
                          animate={{ width: `${widthPct}%` }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        <div className="relative flex h-full items-center px-3 text-[11px] font-medium text-foreground/70">
                          <span className="tabular-nums">
                            {formatNumber(stage.value)}
                          </span>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium">{stage.label}</span>
                        <span className="text-muted-foreground">
                          {formatNumber(stage.value)} users ·{" "}
                          {formatPercent(conversion)} of top
                        </span>
                        {idx > 0 && (
                          <span className="text-muted-foreground">
                            {formatPercent(100 - dropOff)} stage-to-stage
                          </span>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </div>
              );
            })}
          </TooltipProvider>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-border/50 bg-foreground/[0.02] p-3 text-xs">
          <div>
            <div className="text-muted-foreground">Top of funnel</div>
            <div className="mt-0.5 font-medium tabular-nums">
              {formatNumber(funnel[0]?.value ?? 0, { compact: true })}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground">Purchases</div>
            <div className="mt-0.5 font-medium tabular-nums text-secondary">
              {formatNumber(funnel[funnel.length - 1]?.value ?? 0, {
                compact: true,
              })}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground">End-to-end CVR</div>
            <div className="mt-0.5 font-medium tabular-nums text-primary">
              {formatPercent(
                funnel[funnel.length - 1]?.conversionFromTopPct ?? 0,
                2
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
