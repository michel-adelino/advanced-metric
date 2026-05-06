import type {
  Campaign,
  ChannelView,
  FunnelStage,
  Insight,
  KPI,
  TimeSeriesPoint,
} from "./types";
import { formatCurrency, formatMultiplier, formatSignedPercent } from "./format";

interface InsightsInput {
  kpis: KPI[];
  funnel: FunnelStage[];
  channels: ChannelView[];
  campaigns: Campaign[];
  timeSeries: TimeSeriesPoint[];
}

export function generateInsights(input: InsightsInput): Insight[] {
  const insights: Insight[] = [];

  const sortedByRoas = [...input.channels].sort((a, b) => b.roas - a.roas);
  const topChannel = sortedByRoas[0];
  const avgRoas =
    input.channels.reduce((acc, c) => acc + c.roas, 0) / input.channels.length;
  if (topChannel) {
    const vsAvg = ((topChannel.roas - avgRoas) / avgRoas) * 100;
    insights.push({
      id: "top-channel-roas",
      title: `${topChannel.name} leads on ROAS`,
      body: `Returning ${formatMultiplier(topChannel.roas)} — that's ${formatSignedPercent(vsAvg)} vs the channel average. Worth allocating more spend here.`,
      severity: "positive",
      metric: formatMultiplier(topChannel.roas),
    });
  }

  const stagesWithDrop = input.funnel.filter((s) => s.dropOffPct > 0);
  const biggestDrop = stagesWithDrop.reduce(
    (acc, s) => (s.dropOffPct > acc.dropOffPct ? s : acc),
    stagesWithDrop[0]
  );
  if (biggestDrop) {
    insights.push({
      id: "biggest-funnel-drop",
      title: `Biggest drop-off at ${biggestDrop.label}`,
      body: `Visitors fall off by ${biggestDrop.dropOffPct.toFixed(0)}% at this stage. Review page experience, pricing, and trust signals.`,
      severity: biggestDrop.dropOffPct > 40 ? "warning" : "neutral",
      metric: `−${biggestDrop.dropOffPct.toFixed(0)}%`,
    });
  }

  const bestCampaign = [...input.campaigns].sort((a, b) => b.roas - a.roas)[0];
  if (bestCampaign) {
    insights.push({
      id: "best-campaign",
      title: `${bestCampaign.name} is your top performer`,
      body: `Driving ${formatCurrency(bestCampaign.revenue)} on ${formatCurrency(
        bestCampaign.spend
      )} of spend. Consider duplicating its structure across cold audiences.`,
      severity: "positive",
      metric: formatMultiplier(bestCampaign.roas),
    });
  }

  const worstCampaign = [...input.campaigns]
    .filter((c) => c.spend > 1000)
    .sort((a, b) => a.roas - b.roas)[0];
  if (worstCampaign && worstCampaign.roas < 1.5) {
    insights.push({
      id: "underperformer",
      title: `${worstCampaign.name} is underperforming`,
      body: `ROAS at ${formatMultiplier(worstCampaign.roas)} on ${formatCurrency(
        worstCampaign.spend
      )} spend. Pause or rework creative — it's burning budget.`,
      severity: "warning",
      metric: formatMultiplier(worstCampaign.roas),
    });
  }

  const revenueKpi = input.kpis.find((k) => k.id === "revenue");
  if (revenueKpi) {
    const trend = revenueKpi.changePct;
    insights.push({
      id: "revenue-trend",
      title:
        trend >= 0 ? "Revenue is trending up" : "Revenue is slipping",
      body: `Period-over-period revenue is ${formatSignedPercent(trend)} (${formatCurrency(
        revenueKpi.value
      )} vs ${formatCurrency(revenueKpi.previousValue)} prior).`,
      severity: trend >= 0 ? "positive" : "warning",
      metric: formatSignedPercent(trend),
    });
  }

  const cacKpi = input.kpis.find((k) => k.id === "cac");
  if (cacKpi) {
    insights.push({
      id: "cac-trend",
      title:
        cacKpi.changePct < 0
          ? "Acquisition cost is improving"
          : "Acquisition cost is rising",
      body: `CAC moved ${formatSignedPercent(cacKpi.changePct)} to ${formatCurrency(
        cacKpi.value
      )}. ${
        cacKpi.changePct < 0
          ? "Efficiency gains compounding — keep the current creative mix."
          : "Diversify channels and tighten targeting before it eats margin."
      }`,
      severity: cacKpi.changePct < 0 ? "positive" : "warning",
      metric: formatCurrency(cacKpi.value),
    });
  }

  return insights;
}
