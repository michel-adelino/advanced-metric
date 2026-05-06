"use client";

import * as React from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  formatCurrency,
  formatMultiplier,
  formatPercent,
  formatSignedPercent,
} from "@/features/attribution/format";
import type { KPI } from "@/features/attribution/types";

interface KpiCardProps {
  kpi: KPI;
  index?: number;
}

const accentMap = {
  primary: {
    stroke: "hsl(258 90% 66%)",
    fillFrom: "hsl(258 90% 66% / 0.45)",
    fillTo: "hsl(258 90% 66% / 0)",
    glow: "shadow-primary/20",
  },
  secondary: {
    stroke: "hsl(160 84% 45%)",
    fillFrom: "hsl(160 84% 45% / 0.45)",
    fillTo: "hsl(160 84% 45% / 0)",
    glow: "shadow-secondary/20",
  },
  warning: {
    stroke: "hsl(38 92% 55%)",
    fillFrom: "hsl(38 92% 55% / 0.4)",
    fillTo: "hsl(38 92% 55% / 0)",
    glow: "shadow-warning/20",
  },
  danger: {
    stroke: "hsl(0 84% 60%)",
    fillFrom: "hsl(0 84% 60% / 0.4)",
    fillTo: "hsl(0 84% 60% / 0)",
    glow: "shadow-danger/20",
  },
} as const;

function AnimatedNumber({
  value,
  format,
}: {
  value: number;
  format: KPI["format"];
}) {
  const motionValue = useMotionValue(value);
  const display = useTransform(motionValue, (v) => {
    switch (format) {
      case "currency":
        return formatCurrency(v, { compact: v >= 10_000 });
      case "multiplier":
        return formatMultiplier(v);
      case "percent":
        return formatPercent(v, 2);
    }
  });

  React.useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [value, motionValue]);

  return <motion.span>{display}</motion.span>;
}

export function KpiCard({ kpi, index = 0 }: KpiCardProps) {
  const accent = accentMap[kpi.accent];
  const positiveDirection = kpi.id === "cac" ? kpi.changePct < 0 : kpi.changePct >= 0;
  const TrendIcon = kpi.changePct >= 0 ? ArrowUpRight : ArrowDownRight;
  const sparkData = kpi.sparkline.map((v, i) => ({ i, v }));

  const gradientId = React.useId().replace(/[:]/g, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card
        className={cn(
          "relative overflow-hidden p-5 hover:shadow-xl transition-shadow",
          accent.glow
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-medium text-muted-foreground">
            {kpi.label}
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium",
              positiveDirection
                ? "bg-secondary/15 text-secondary"
                : "bg-danger/15 text-danger"
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {formatSignedPercent(kpi.changePct)}
          </div>
        </div>

        <div className="mt-3 text-3xl font-semibold tracking-tight tabular-nums md:text-[32px]">
          <AnimatedNumber value={kpi.value} format={kpi.format} />
        </div>

        <div className="mt-1 text-[11px] text-muted-foreground">
          vs prior period
        </div>

        <div className="mt-4 -mx-1 h-14">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData} margin={{ top: 2, right: 2, bottom: 0, left: 2 }}>
              <defs>
                <linearGradient id={`sparkfill-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accent.fillFrom} />
                  <stop offset="100%" stopColor={accent.fillTo} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={accent.stroke}
                strokeWidth={2}
                fill={`url(#sparkfill-${gradientId})`}
                isAnimationActive
                animationDuration={900}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-3xl"
          style={{ backgroundColor: accent.fillFrom }}
        />
      </Card>
    </motion.div>
  );
}
