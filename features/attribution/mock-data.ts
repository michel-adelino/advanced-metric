import type {
  Campaign,
  Channel,
  ChannelKey,
  FunnelStage,
  JourneyPath,
  KPI,
  TimeSeriesPoint,
} from "./types";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(0xa11ce);
const between = (min: number, max: number) => min + rand() * (max - min);

function buildSparkline(start: number, points = 24, vol = 0.06): number[] {
  let v = start;
  const out: number[] = [];
  for (let i = 0; i < points; i++) {
    const drift = Math.sin(i / 3) * 0.02;
    const noise = (rand() - 0.5) * vol;
    v = Math.max(v * (1 + drift + noise), 0);
    out.push(Math.round(v * 100) / 100);
  }
  return out;
}

export const baseKpis: KPI[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: 1_284_540,
    previousValue: 1_098_220,
    changePct: 16.97,
    format: "currency",
    sparkline: buildSparkline(40_000, 24, 0.07),
    accent: "primary",
  },
  {
    id: "roas",
    label: "ROAS",
    value: 4.62,
    previousValue: 3.91,
    changePct: 18.16,
    format: "multiplier",
    sparkline: buildSparkline(4.1, 24, 0.04),
    accent: "secondary",
  },
  {
    id: "cac",
    label: "Customer Acquisition Cost",
    value: 28.4,
    previousValue: 31.2,
    changePct: -8.97,
    format: "currency",
    sparkline: buildSparkline(31, 24, 0.05).reverse(),
    accent: "warning",
  },
  {
    id: "conversionRate",
    label: "Conversion Rate",
    value: 3.84,
    previousValue: 3.47,
    changePct: 10.66,
    format: "percent",
    sparkline: buildSparkline(3.4, 24, 0.05),
    accent: "primary",
  },
];

const FUNNEL_RAW = [
  { key: "impressions", label: "Impressions", value: 1_240_000 },
  { key: "clicks", label: "Clicks", value: 84_320 },
  { key: "landing", label: "Landing Page", value: 61_180 },
  { key: "atc", label: "Add to Cart", value: 18_240 },
  { key: "purchase", label: "Purchase", value: 9_410 },
];

export const baseFunnel: FunnelStage[] = FUNNEL_RAW.map((s, i, arr) => {
  const prev = i === 0 ? s.value : arr[i - 1].value;
  const top = arr[0].value;
  return {
    key: s.key,
    label: s.label,
    value: s.value,
    dropOffPct: i === 0 ? 0 : ((prev - s.value) / prev) * 100,
    conversionFromTopPct: (s.value / top) * 100,
  };
});

export const baseChannels: Channel[] = [
  {
    key: "google",
    name: "Google Ads",
    color: "#FBBC05",
    spend: 84_200,
    revenueFirstTouch: 312_400,
    revenueLastTouch: 421_500,
    ctr: 4.2,
    conversions: 3_120,
  },
  {
    key: "facebook",
    name: "Facebook Ads",
    color: "#1877F2",
    spend: 121_700,
    revenueFirstTouch: 401_800,
    revenueLastTouch: 318_900,
    ctr: 2.8,
    conversions: 2_840,
  },
  {
    key: "email",
    name: "Email",
    color: "#8B5CF6",
    spend: 14_300,
    revenueFirstTouch: 88_700,
    revenueLastTouch: 184_600,
    ctr: 5.6,
    conversions: 1_860,
  },
  {
    key: "organic",
    name: "Organic",
    color: "#10B981",
    spend: 0,
    revenueFirstTouch: 421_900,
    revenueLastTouch: 359_540,
    ctr: 6.1,
    conversions: 1_590,
  },
];

function seasonalDay(i: number, total: number, base: number, amplitude: number) {
  const week = Math.sin((i / 7) * Math.PI * 2) * 0.18;
  const trend = (i / total) * 0.22;
  const noise = (rand() - 0.5) * 0.12;
  return Math.max(base * (1 + week + trend + noise) * (1 + amplitude * 0), base * 0.4);
}

export function buildTimeSeries(days: number): TimeSeriesPoint[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const out: TimeSeriesPoint[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const idx = days - 1 - i;
    const revenue = Math.round(seasonalDay(idx, days, 14_500, 0));
    const spend = Math.round(revenue / (3.6 + (rand() - 0.5) * 0.7));
    out.push({
      date: d.toISOString().slice(0, 10),
      revenue,
      spend,
    });
  }
  return out;
}

export const baseTimeSeries90d = buildTimeSeries(90);

export const baseCampaigns: Campaign[] = [
  {
    id: "c-001",
    name: "Brand Search — US",
    channel: "google",
    spend: 18_400,
    revenue: 124_300,
    roas: 6.76,
    ctr: 7.8,
    status: "scaling",
  },
  {
    id: "c-002",
    name: "Lookalike 1% — US",
    channel: "facebook",
    spend: 32_100,
    revenue: 96_400,
    roas: 3.0,
    ctr: 2.2,
    status: "active",
  },
  {
    id: "c-003",
    name: "Retargeting — Cart Abandoners",
    channel: "facebook",
    spend: 11_800,
    revenue: 88_200,
    roas: 7.47,
    ctr: 3.4,
    status: "scaling",
  },
  {
    id: "c-004",
    name: "Welcome Series",
    channel: "email",
    spend: 1_200,
    revenue: 42_800,
    roas: 35.66,
    ctr: 8.4,
    status: "active",
  },
  {
    id: "c-005",
    name: "Performance Max — Catalog",
    channel: "google",
    spend: 28_900,
    revenue: 72_400,
    roas: 2.51,
    ctr: 3.1,
    status: "active",
  },
  {
    id: "c-006",
    name: "Reels Creators Test",
    channel: "facebook",
    spend: 9_400,
    revenue: 12_700,
    roas: 1.35,
    ctr: 1.4,
    status: "paused",
  },
  {
    id: "c-007",
    name: "Black Friday Teaser",
    channel: "email",
    spend: 600,
    revenue: 18_900,
    roas: 31.5,
    ctr: 6.9,
    status: "active",
  },
  {
    id: "c-008",
    name: "Shopping — Long Tail",
    channel: "google",
    spend: 14_200,
    revenue: 31_400,
    roas: 2.21,
    ctr: 2.6,
    status: "active",
  },
  {
    id: "c-009",
    name: "Influencer Collab — Q2",
    channel: "facebook",
    spend: 7_800,
    revenue: 6_100,
    roas: 0.78,
    ctr: 1.1,
    status: "paused",
  },
  {
    id: "c-010",
    name: "Win-back Flow",
    channel: "email",
    spend: 900,
    revenue: 21_400,
    roas: 23.78,
    ctr: 5.8,
    status: "active",
  },
];

export const baseJourneys: JourneyPath[] = [
  {
    id: "j-1",
    customer: "Anna K.",
    value: 184,
    touches: [
      { type: "ad-click", channel: "facebook", label: "Facebook Ad Click", hoursAfterStart: 0 },
      { type: "email", channel: "email", label: "Welcome Email", hoursAfterStart: 18 },
      { type: "retargeting", channel: "google", label: "Google Retargeting", hoursAfterStart: 52 },
      { type: "purchase", channel: "system", label: "Purchase", hoursAfterStart: 73 },
    ],
  },
  {
    id: "j-2",
    customer: "Marcus T.",
    value: 92,
    touches: [
      { type: "organic", channel: "organic", label: "Organic Search", hoursAfterStart: 0 },
      { type: "ad-click", channel: "facebook", label: "Facebook Ad Click", hoursAfterStart: 26 },
      { type: "email", channel: "email", label: "Cart Recovery Email", hoursAfterStart: 41 },
      { type: "purchase", channel: "system", label: "Purchase", hoursAfterStart: 49 },
    ],
  },
  {
    id: "j-3",
    customer: "Priya S.",
    value: 268,
    touches: [
      { type: "ad-click", channel: "google", label: "Google Brand Search", hoursAfterStart: 0 },
      { type: "retargeting", channel: "facebook", label: "FB Retargeting", hoursAfterStart: 8 },
      { type: "purchase", channel: "system", label: "Purchase", hoursAfterStart: 14 },
    ],
  },
  {
    id: "j-4",
    customer: "Lukas H.",
    value: 412,
    touches: [
      { type: "email", channel: "email", label: "Newsletter Open", hoursAfterStart: 0 },
      { type: "organic", channel: "organic", label: "Direct Visit", hoursAfterStart: 36 },
      { type: "ad-click", channel: "google", label: "Google Shopping", hoursAfterStart: 60 },
      { type: "email", channel: "email", label: "Discount Email", hoursAfterStart: 84 },
      { type: "purchase", channel: "system", label: "Purchase", hoursAfterStart: 96 },
    ],
  },
];

export const channelMeta: Record<ChannelKey, { name: string; color: string }> = {
  facebook: { name: "Facebook Ads", color: "#1877F2" },
  google: { name: "Google Ads", color: "#FBBC05" },
  organic: { name: "Organic", color: "#10B981" },
  email: { name: "Email", color: "#8B5CF6" },
};
