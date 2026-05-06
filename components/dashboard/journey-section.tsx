"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Mail,
  MousePointerClick,
  Repeat,
  Search as SearchIcon,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import { Badge } from "@/components/ui/badge";
import { channelMeta } from "@/features/attribution/mock-data";
import { formatCurrency } from "@/features/attribution/format";
import type {
  ChannelKey,
  JourneyPath,
  JourneyTouchType,
} from "@/features/attribution/types";
import { cn } from "@/lib/utils";

interface JourneySectionProps {
  journeys: JourneyPath[];
}

const ICON_BY_TYPE: Record<JourneyTouchType, LucideIcon> = {
  "ad-click": MousePointerClick,
  email: Mail,
  retargeting: Repeat,
  organic: SearchIcon,
  purchase: Check,
};

function colorFor(channel: ChannelKey | "system") {
  if (channel === "system") return "hsl(160 84% 45%)";
  return channelMeta[channel].color;
}

function relativeTime(hours: number) {
  if (hours === 0) return "Start";
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  const remH = hours % 24;
  return remH === 0 ? `${days}d` : `${days}d ${remH}h`;
}

export function JourneySection({ journeys }: JourneySectionProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <SectionHeader
          icon={<Users className="h-4 w-4" />}
          title="Customer Journeys"
          description="Multi-touch paths to purchase"
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {journeys.map((path, pathIdx) => (
          <motion.div
            key={path.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: pathIdx * 0.06, duration: 0.45 }}
            className="rounded-xl border border-border/40 bg-foreground/[0.02] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-[11px] font-medium text-primary">
                  {path.customer
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-medium text-foreground">
                    {path.customer}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {path.touches.length} touchpoints
                  </span>
                </div>
              </div>
              <Badge variant="secondary" className="font-normal">
                {formatCurrency(path.value)} order
              </Badge>
            </div>

            <div className="relative flex flex-wrap items-center gap-y-3">
              {path.touches.map((touch, idx) => {
                const Icon = ICON_BY_TYPE[touch.type];
                const isLast = idx === path.touches.length - 1;
                const color = colorFor(touch.channel);
                return (
                  <React.Fragment key={`${path.id}-${idx}`}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: pathIdx * 0.06 + idx * 0.08,
                        duration: 0.35,
                      }}
                      className="flex items-center gap-2"
                    >
                      <div
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl border border-border/50",
                          isLast ? "bg-secondary/20" : "bg-foreground/[0.04]"
                        )}
                        style={!isLast ? { boxShadow: `inset 0 0 0 1px ${color}33` } : undefined}
                      >
                        <Icon
                          className="h-4 w-4"
                          style={{ color: isLast ? "hsl(160 84% 45%)" : color }}
                        />
                      </div>
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-medium">
                          {touch.label}
                        </span>
                        <span className="text-[10px] text-muted-foreground tabular-nums">
                          {relativeTime(touch.hoursAfterStart)}
                        </span>
                      </div>
                    </motion.div>
                    {!isLast && (
                      <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: pathIdx * 0.06 + idx * 0.08 + 0.04,
                          duration: 0.4,
                        }}
                        className="mx-2 h-px flex-1 origin-left bg-gradient-to-r from-border/80 via-border/30 to-border/80"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, hsl(var(--border)) 50%, transparent 50%)",
                          backgroundSize: "8px 1px",
                          backgroundRepeat: "repeat-x",
                          minWidth: 24,
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
