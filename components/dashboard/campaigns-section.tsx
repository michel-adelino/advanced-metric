"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { channelMeta } from "@/features/attribution/mock-data";
import {
  formatCurrency,
  formatMultiplier,
  formatPercent,
} from "@/features/attribution/format";
import type { Campaign } from "@/features/attribution/types";
import { cn } from "@/lib/utils";

type SortKey = "name" | "spend" | "revenue" | "roas" | "ctr";
type SortDir = "asc" | "desc";

interface CampaignsSectionProps {
  campaigns: Campaign[];
}

const STATUS_VARIANT = {
  active: "secondary",
  scaling: "default",
  paused: "muted",
} as const;

const STATUS_LABEL = {
  active: "Active",
  scaling: "Scaling",
  paused: "Paused",
} as const;

export function CampaignsSection({ campaigns }: CampaignsSectionProps) {
  const [sortKey, setSortKey] = React.useState<SortKey>("roas");
  const [sortDir, setSortDir] = React.useState<SortDir>("desc");

  const sorted = React.useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    return [...campaigns].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number")
        return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [campaigns, sortKey, sortDir]);

  const bestRoas = Math.max(...campaigns.map((c) => c.roas));
  const worstRoas = Math.min(...campaigns.map((c) => c.roas));

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" ? "asc" : "desc");
    }
  };

  const SortIcon = ({ active, dir }: { active: boolean; dir: SortDir }) =>
    !active ? (
      <ArrowUpDown className="h-3 w-3 opacity-40" />
    ) : dir === "asc" ? (
      <ArrowUp className="h-3 w-3" />
    ) : (
      <ArrowDown className="h-3 w-3" />
    );

  return (
    <Card>
      <CardHeader>
        <SectionHeader
          icon={<Megaphone className="h-4 w-4" />}
          title="Campaign Performance"
          description="Sortable view across all live campaigns"
        />
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5">
                <button
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                  onClick={() => toggleSort("name")}
                >
                  Campaign
                  <SortIcon active={sortKey === "name"} dir={sortDir} />
                </button>
              </TableHead>
              <TableHead>Channel</TableHead>
              <TableHead className="text-right">
                <button
                  className="flex w-full items-center justify-end gap-1 hover:text-foreground transition-colors"
                  onClick={() => toggleSort("spend")}
                >
                  Spend
                  <SortIcon active={sortKey === "spend"} dir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  className="flex w-full items-center justify-end gap-1 hover:text-foreground transition-colors"
                  onClick={() => toggleSort("revenue")}
                >
                  Revenue
                  <SortIcon active={sortKey === "revenue"} dir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  className="flex w-full items-center justify-end gap-1 hover:text-foreground transition-colors"
                  onClick={() => toggleSort("roas")}
                >
                  ROAS
                  <SortIcon active={sortKey === "roas"} dir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  className="flex w-full items-center justify-end gap-1 hover:text-foreground transition-colors"
                  onClick={() => toggleSort("ctr")}
                >
                  CTR
                  <SortIcon active={sortKey === "ctr"} dir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((c) => {
              const isBest = c.roas === bestRoas;
              const isWorst = c.roas === worstRoas;
              const meta = channelMeta[c.channel];
              return (
                <TableRow
                  key={c.id}
                  className={cn(
                    "relative",
                    isBest && "bg-secondary/[0.04]",
                    isWorst && "bg-warning/[0.04]"
                  )}
                >
                  <TableCell className="pl-5 font-medium">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "h-6 w-0.5 rounded-full",
                          isBest
                            ? "bg-secondary"
                            : isWorst
                            ? "bg-warning"
                            : "bg-transparent"
                        )}
                      />
                      <span>{c.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="muted" className="font-normal">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: meta.color }}
                      />
                      {meta.name}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatCurrency(c.spend, { compact: true })}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(c.revenue, { compact: true })}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right tabular-nums font-medium",
                      isBest && "text-secondary",
                      isWorst && "text-warning"
                    )}
                  >
                    {formatMultiplier(c.roas)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatPercent(c.ctr, 1)}
                  </TableCell>
                  <TableCell className="text-right pr-5">
                    <Badge
                      variant={STATUS_VARIANT[c.status]}
                      className="font-normal"
                    >
                      {STATUS_LABEL[c.status]}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
