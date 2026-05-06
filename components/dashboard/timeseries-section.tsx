"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LineChart as LineChartIcon } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import { ChartTooltip } from "./chart-tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/features/attribution/format";
import type { DateRange, TimeSeriesPoint } from "@/features/attribution/types";

interface TimeseriesSectionProps {
  data: TimeSeriesPoint[];
  dateRange: DateRange;
  onDateRangeChange: (value: DateRange) => void;
}

function formatDateTick(date: string) {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatDateLong(date: string) {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function TimeseriesSection({
  data,
  dateRange,
  onDateRangeChange,
}: TimeseriesSectionProps) {
  const totalRevenue = data.reduce((acc, p) => acc + p.revenue, 0);
  const totalSpend = data.reduce((acc, p) => acc + p.spend, 0);
  const roas = totalSpend > 0 ? totalRevenue / totalSpend : 0;

  const tickInterval = Math.max(1, Math.floor(data.length / 6));

  return (
    <Card>
      <CardHeader>
        <SectionHeader
          icon={<LineChartIcon className="h-4 w-4" />}
          title="Revenue & Spend Over Time"
          description="Daily performance with rolling spend efficiency"
          actions={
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
          }
        />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3 mb-5">
          <Stat label="Revenue" value={formatCurrency(totalRevenue)} accent="primary" />
          <Stat label="Ad spend" value={formatCurrency(totalSpend)} accent="secondary" />
          <Stat label="Blended ROAS" value={`${roas.toFixed(2)}x`} accent="warning" />
        </div>

        <div className="h-72 -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 16, bottom: 0, left: 8 }}
            >
              <defs>
                <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(258 90% 66%)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="hsl(258 90% 66%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(160 84% 45%)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(160 84% 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 6"
                stroke="hsl(var(--border) / 0.6)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted))"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatDateTick}
                interval={tickInterval}
                minTickGap={20}
              />
              <YAxis
                stroke="hsl(var(--muted))"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  formatCurrency(Number(v), { compact: true })
                }
                width={60}
              />
              <RTooltip
                cursor={{ stroke: "hsl(var(--foreground) / 0.2)", strokeWidth: 1 }}
                content={
                  <ChartTooltip
                    formatLabel={(l) => formatDateLong(String(l))}
                    formatValue={(v) => formatCurrency(v)}
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="hsl(258 90% 66%)"
                strokeWidth={2}
                fill="url(#revFill)"
                isAnimationActive
                animationDuration={700}
              />
              <Area
                type="monotone"
                dataKey="spend"
                name="Spend"
                stroke="hsl(160 84% 45%)"
                strokeWidth={2}
                fill="url(#spendFill)"
                isAnimationActive
                animationDuration={700}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          <LegendDot color="hsl(258 90% 66%)" label="Revenue" />
          <LegendDot color="hsl(160 84% 45%)" label="Ad spend" />
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "primary" | "secondary" | "warning";
}) {
  const tones = {
    primary: "text-primary",
    secondary: "text-secondary",
    warning: "text-warning",
  } as const;
  return (
    <div className="rounded-xl border border-border/40 bg-foreground/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className={`mt-1 text-lg font-semibold tabular-nums ${tones[accent]}`}>
        {value}
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-muted-foreground">
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </div>
  );
}
