"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Network } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import { ChartTooltip } from "./chart-tooltip";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  formatCurrency,
  formatMultiplier,
  formatPercent,
} from "@/features/attribution/format";
import type { Attribution, ChannelView } from "@/features/attribution/types";
import { cn } from "@/lib/utils";

interface ChannelSectionProps {
  channels: ChannelView[];
  attribution: Attribution;
  onAttributionChange: (value: Attribution) => void;
}

export function ChannelSection({
  channels,
  attribution,
  onAttributionChange,
}: ChannelSectionProps) {
  const totalRevenue = channels.reduce((acc, c) => acc + c.revenue, 0);
  const paidChannels = channels.filter((c) => c.spend > 0);
  const sortedByRoas = [...paidChannels].sort((a, b) => b.roas - a.roas);
  const freeChannels = channels.filter((c) => c.spend === 0);

  return (
    <Card>
      <CardHeader>
        <SectionHeader
          icon={<Network className="h-4 w-4" />}
          title="Channel Attribution"
          description="Revenue share and return on ad spend by channel"
          actions={
            <Tabs
              value={attribution}
              onValueChange={(v) => onAttributionChange(v as Attribution)}
            >
              <TabsList>
                <TabsTrigger value="first">First-touch</TabsTrigger>
                <TabsTrigger value="last">Last-touch</TabsTrigger>
              </TabsList>
            </Tabs>
          }
        />
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={attribution}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <div className="flex flex-col">
              <div className="text-xs font-medium text-muted-foreground">
                Revenue by channel
              </div>
              <div className="relative mt-2 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={channels}
                      dataKey="revenue"
                      nameKey="name"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      stroke="none"
                      isAnimationActive
                      animationDuration={700}
                    >
                      {channels.map((c) => (
                        <Cell key={c.key} fill={c.color} />
                      ))}
                    </Pie>
                    <RTooltip
                      cursor={false}
                      content={
                        <ChartTooltip
                          formatValue={(v) => formatCurrency(v, { compact: true })}
                        />
                      }
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Total
                  </span>
                  <span className="text-xl font-semibold tabular-nums">
                    {formatCurrency(totalRevenue, { compact: true })}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {channels.map((c) => (
                  <div
                    key={c.key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/40 bg-foreground/[0.02] px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: c.color }}
                      />
                      <span className="truncate text-xs">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="tabular-nums text-foreground/90">
                        {formatCurrency(c.revenue, { compact: true })}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">
                        {formatPercent(c.share, 0)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="text-xs font-medium text-muted-foreground">
                ROAS by channel
              </div>
              <div className="mt-2 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={sortedByRoas}
                    layout="vertical"
                    margin={{ top: 8, right: 16, bottom: 8, left: 8 }}
                  >
                    <XAxis
                      type="number"
                      stroke="hsl(var(--muted))"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => formatMultiplier(v)}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      stroke="hsl(var(--muted))"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      width={90}
                    />
                    <RTooltip
                      cursor={{ fill: "hsl(var(--foreground) / 0.04)" }}
                      content={
                        <ChartTooltip
                          formatValue={(v) => formatMultiplier(v)}
                        />
                      }
                    />
                    <Bar
                      dataKey="roas"
                      radius={[0, 8, 8, 0]}
                      isAnimationActive
                      animationDuration={700}
                    >
                      {sortedByRoas.map((c) => (
                        <Cell key={c.key} fill={c.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 flex flex-col gap-1.5">
                {sortedByRoas.map((c, i) => (
                  <div
                    key={c.key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/40 bg-foreground/[0.02] px-2.5 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-medium",
                          i === 0
                            ? "bg-secondary/20 text-secondary"
                            : "bg-foreground/[0.06] text-muted-foreground"
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="truncate">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span>
                        Spend{" "}
                        <span className="text-foreground/90 tabular-nums">
                          {formatCurrency(c.spend, { compact: true })}
                        </span>
                      </span>
                      <span className="tabular-nums font-medium text-foreground">
                        {formatMultiplier(c.roas)}
                      </span>
                    </div>
                  </div>
                ))}
                {freeChannels.map((c) => (
                  <div
                    key={c.key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-border/40 bg-foreground/[0.01] px-2.5 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-foreground/[0.04] text-[10px] font-medium text-muted-foreground">
                        —
                      </span>
                      <span className="truncate">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span>
                        Revenue{" "}
                        <span className="text-foreground/90 tabular-nums">
                          {formatCurrency(c.revenue, { compact: true })}
                        </span>
                      </span>
                      <span className="text-secondary">Unpaid</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
