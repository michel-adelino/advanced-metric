export type DateRange = "7d" | "30d" | "90d";
export type Attribution = "first" | "last";

export type ChannelKey = "facebook" | "google" | "organic" | "email";

export interface KPI {
  id: "revenue" | "roas" | "cac" | "conversionRate";
  label: string;
  value: number;
  previousValue: number;
  changePct: number;
  format: "currency" | "multiplier" | "percent";
  sparkline: number[];
  accent: "primary" | "secondary" | "warning" | "danger";
}

export interface FunnelStage {
  key: string;
  label: string;
  value: number;
  dropOffPct: number;
  conversionFromTopPct: number;
}

export interface Channel {
  key: ChannelKey;
  name: string;
  color: string;
  spend: number;
  revenueFirstTouch: number;
  revenueLastTouch: number;
  ctr: number;
  conversions: number;
}

export interface ChannelView {
  key: ChannelKey;
  name: string;
  color: string;
  spend: number;
  revenue: number;
  roas: number;
  ctr: number;
  conversions: number;
  share: number;
}

export interface TimeSeriesPoint {
  date: string;
  revenue: number;
  spend: number;
}

export type CampaignStatus = "active" | "paused" | "scaling";

export interface Campaign {
  id: string;
  name: string;
  channel: ChannelKey;
  spend: number;
  revenue: number;
  roas: number;
  ctr: number;
  status: CampaignStatus;
}

export type JourneyTouchType = "ad-click" | "email" | "retargeting" | "organic" | "purchase";

export interface JourneyTouch {
  type: JourneyTouchType;
  channel: ChannelKey | "system";
  label: string;
  hoursAfterStart: number;
}

export interface JourneyPath {
  id: string;
  customer: string;
  value: number;
  touches: JourneyTouch[];
}

export type InsightSeverity = "positive" | "warning" | "neutral";

export interface Insight {
  id: string;
  title: string;
  body: string;
  severity: InsightSeverity;
  metric?: string;
}
