"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TooltipPayload {
  name?: string | number;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: Record<string, unknown>;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string | number;
  formatValue?: (value: number, name?: string) => string;
  formatLabel?: (label: string | number) => string;
  className?: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  formatValue,
  formatLabel,
  className,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className={cn(
        "min-w-[140px] rounded-xl glass-strong px-3 py-2 text-xs shadow-2xl",
        className
      )}
    >
      {label !== undefined && (
        <div className="mb-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          {formatLabel ? formatLabel(label) : label}
        </div>
      )}
      <div className="flex flex-col gap-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="capitalize text-muted-foreground">
                {String(entry.name ?? entry.dataKey ?? "")}
              </span>
            </div>
            <span className="font-medium tabular-nums">
              {formatValue
                ? formatValue(Number(entry.value ?? 0), String(entry.name ?? ""))
                : String(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
