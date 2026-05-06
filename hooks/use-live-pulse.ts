"use client";

import * as React from "react";

export function useLivePulse(enabled: boolean, intervalMs = 5000) {
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => window.clearInterval(id);
  }, [enabled, intervalMs]);

  return tick;
}
