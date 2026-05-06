"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import { DashboardShell } from "./dashboard-shell";
import { Topbar } from "./topbar";
import { KpiCard } from "./kpi-card";
import { FunnelSection } from "./funnel-section";
import { InsightsSection } from "./insights-section";
import { ChannelSection } from "./channel-section";
import { TimeseriesSection } from "./timeseries-section";
import { CampaignsSection } from "./campaigns-section";
import { JourneySection } from "./journey-section";
import {
  KpiCardSkeleton,
  SectionSkeleton,
} from "./dashboard-skeleton";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { useLivePulse } from "@/hooks/use-live-pulse";
import type {
  Attribution,
  DateRange,
} from "@/features/attribution/types";

export function Dashboard() {
  const [dateRange, setDateRange] = React.useState<DateRange>("30d");
  const [attribution, setAttribution] = React.useState<Attribution>("last");
  const [live, setLive] = React.useState(false);
  const [exporting, setExporting] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  const liveTick = useLivePulse(live, 5000);
  const data = useDashboardData({ dateRange, attribution, liveTick });

  const dashboardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 550);
    return () => window.clearTimeout(id);
  }, []);

  const handleExport = React.useCallback(async () => {
    if (!dashboardRef.current) return;
    setExporting(true);
    try {
      const isDark =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("dark");
      const dataUrl = await toPng(dashboardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: isDark ? "#0B0F19" : "#ffffff",
        filter: (node) => {
          if (node instanceof HTMLElement && node.dataset.exportIgnore === "true") {
            return false;
          }
          return true;
        },
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `pulse-dashboard-${new Date()
        .toISOString()
        .slice(0, 10)}.png`;
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    } finally {
      setExporting(false);
    }
  }, []);

  return (
    <DashboardShell
      topbar={
        <Topbar
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          attribution={attribution}
          onAttributionChange={setAttribution}
          live={live}
          onLiveChange={setLive}
          onExport={handleExport}
          exporting={exporting}
        />
      }
    >
      <div ref={dashboardRef} id="dashboard-root" className="flex flex-col gap-6">
        <section id="overview" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {!ready
            ? Array.from({ length: 4 }).map((_, i) => (
                <KpiCardSkeleton key={i} />
              ))
            : data.kpis.map((kpi, i) => (
                <KpiCard key={kpi.id} kpi={kpi} index={i} />
              ))}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            id="funnel"
            className="lg:col-span-8"
          >
            {ready ? (
              <FunnelSection funnel={data.funnel} />
            ) : (
              <SectionSkeleton height={320} />
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            id="insights"
            className="lg:col-span-4"
          >
            {ready ? (
              <InsightsSection insights={data.insights} />
            ) : (
              <SectionSkeleton height={320} />
            )}
          </motion.div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          id="channels"
        >
          {ready ? (
            <ChannelSection
              channels={data.channels}
              attribution={attribution}
              onAttributionChange={setAttribution}
            />
          ) : (
            <SectionSkeleton height={420} />
          )}
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          id="timeseries"
        >
          {ready ? (
            <TimeseriesSection
              data={data.timeSeries}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
            />
          ) : (
            <SectionSkeleton height={360} />
          )}
        </motion.section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            id="campaigns"
            className="xl:col-span-7"
          >
            {ready ? (
              <CampaignsSection campaigns={data.campaigns} />
            ) : (
              <SectionSkeleton height={420} />
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            id="journey"
            className="xl:col-span-5"
          >
            {ready ? (
              <JourneySection journeys={data.journeys} />
            ) : (
              <SectionSkeleton height={420} />
            )}
          </motion.div>
        </section>

        <footer className="pt-2 pb-4 text-center text-[11px] text-muted-foreground">
          Pulse · Marketing Attribution Demo · Mock data refreshed{" "}
          {live ? "every 5s" : "manually"}
        </footer>
      </div>
    </DashboardShell>
  );
}
