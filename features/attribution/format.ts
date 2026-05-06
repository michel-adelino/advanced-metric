export function formatCurrency(n: number, opts: { compact?: boolean } = {}) {
  if (opts.compact) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(n);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatNumber(n: number, opts: { compact?: boolean } = {}) {
  if (opts.compact) {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(n);
  }
  return new Intl.NumberFormat("en-US").format(Math.round(n));
}

export function formatPercent(n: number, fractionDigits = 1) {
  return `${n.toFixed(fractionDigits)}%`;
}

export function formatMultiplier(n: number) {
  return `${n.toFixed(2)}x`;
}

export function formatSignedPercent(n: number, fractionDigits = 1) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(fractionDigits)}%`;
}

export function formatKpi(value: number, format: "currency" | "multiplier" | "percent") {
  switch (format) {
    case "currency":
      return formatCurrency(value, { compact: value >= 10_000 });
    case "multiplier":
      return formatMultiplier(value);
    case "percent":
      return formatPercent(value, 2);
  }
}
