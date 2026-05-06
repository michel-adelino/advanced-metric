"use client";

import * as React from "react";
import {
  baseCampaigns,
  baseChannels,
  baseFunnel,
  baseJourneys,
  baseKpis,
  baseTimeSeries90d,
} from "@/features/attribution/mock-data";
import { generateInsights } from "@/features/attribution/insights";
import type {
  Attribution,
  Campaign,
  ChannelView,
  DateRange,
  FunnelStage,
  Insight,
  JourneyPath,
  KPI,
  TimeSeriesPoint,
} from "@/features/attribution/types";

interface Filters {
  dateRange: DateRange;
  attribution: Attribution;
  liveTick: number;
}

interface DashboardData {
  kpis: KPI[];
  funnel: FunnelStage[];
  channels: ChannelView[];
  timeSeries: TimeSeriesPoint[];
  campaigns: Campaign[];
  journeys: JourneyPath[];
  insights: Insight[];
}

const RANGE_DAYS: Record<DateRange, number> = { "7d": 7, "30d": 30, "90d": 90 };

function pseudoNoise(seed: number, magnitude = 0.02) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const fractional = x - Math.floor(x);
  return (fractional - 0.5) * 2 * magnitude;
}

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function useDashboardData(filters: Filters): DashboardData {
  return React.useMemo(() => {
    const days = RANGE_DAYS[filters.dateRange];
    const timeSeries = baseTimeSeries90d
      .slice(-days)
      .map((p, i) => {
        const noise = filters.liveTick > 0 ? pseudoNoise(filters.liveTick + i, 0.015) : 0;
        return {
          ...p,
          revenue: Math.round(p.revenue * (1 + noise)),
          spend: Math.round(p.spend * (1 + noise * 0.6)),
        };
      });

    const scale = days / 30;
    const sparkSlice = timeSeries.slice(-Math.min(timeSeries.length, 24));
    const liveNoise = (id: string) =>
      filters.liveTick > 0
        ? pseudoNoise(filters.liveTick + hashString(id), 0.012)
        : 0;

    const kpis: KPI[] = baseKpis.map((kpi) => {
      const noise = 1 + liveNoise(kpi.id);

      const buildSparkFor = (id: KPI["id"]): number[] => {
        if (id === "revenue") return sparkSlice.map((p) => p.revenue);
        if (id === "roas")
          return sparkSlice.map((p) => (p.spend > 0 ? p.revenue / p.spend : 0));
        if (id === "cac") {
          return sparkSlice.map((p) => {
            const conv = Math.max(p.revenue / 380, 1);
            return p.spend / conv;
          });
        }
        return sparkSlice.map((p) => {
          const conv = Math.max(p.revenue / 380, 1);
          const visitors = Math.max(p.spend / 0.6, 1);
          return (conv / visitors) * 100;
        });
      };

      switch (kpi.id) {
        case "revenue": {
          const value = kpi.value * scale * noise;
          const previousValue = kpi.previousValue * scale;
          return {
            ...kpi,
            value,
            previousValue,
            changePct: ((value - previousValue) / previousValue) * 100,
            sparkline: buildSparkFor("revenue"),
          };
        }
        case "roas": {
          const value = kpi.value * noise;
          const previousValue = kpi.previousValue;
          return {
            ...kpi,
            value,
            previousValue,
            changePct: ((value - previousValue) / previousValue) * 100,
            sparkline: buildSparkFor("roas"),
          };
        }
        case "cac": {
          const value = kpi.value * noise;
          const previousValue = kpi.previousValue;
          return {
            ...kpi,
            value,
            previousValue,
            changePct: ((value - previousValue) / previousValue) * 100,
            sparkline: buildSparkFor("cac"),
          };
        }
        case "conversionRate": {
          const value = kpi.value * noise;
          const previousValue = kpi.previousValue;
          return {
            ...kpi,
            value,
            previousValue,
            changePct: ((value - previousValue) / previousValue) * 100,
            sparkline: buildSparkFor("conversionRate"),
          };
        }
        default:
          return kpi;
      }
    });

    const channelTotals = baseChannels.map((c) => ({
      ...c,
      revenue:
        filters.attribution === "first" ? c.revenueFirstTouch : c.revenueLastTouch,
    }));
    const totalChannelRevenue = channelTotals.reduce((acc, c) => acc + c.revenue, 0);
    const channels: ChannelView[] = channelTotals.map((c) => ({
      key: c.key,
      name: c.name,
      color: c.color,
      spend: c.spend,
      revenue: c.revenue,
      roas: c.spend > 0 ? c.revenue / c.spend : 0,
      ctr: c.ctr,
      conversions: c.conversions,
      share: totalChannelRevenue > 0 ? (c.revenue / totalChannelRevenue) * 100 : 0,
    }));

    const insights = generateInsights({
      kpis,
      funnel: baseFunnel,
      channels: channels.map((c) => ({
        ...c,
        roas: Number.isFinite(c.roas) ? c.roas : 0,
      })),
      campaigns: baseCampaigns,
      timeSeries,
    });

    return {
      kpis,
      funnel: baseFunnel,
      channels,
      timeSeries,
      campaigns: baseCampaigns,
      journeys: baseJourneys,
      insights,
    };
  }, [filters.dateRange, filters.attribution, filters.liveTick]);
}
