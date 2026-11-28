"use client";

import { useEffect, useState } from "react";

const DAY_MS = 86_400_000;

function kstTodayUtc(): number {
  const now = new Date(Date.now() + 9 * 3_600_000);
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function isoToUtc(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export function dayDiff(targetIso: string): number {
  return Math.round((isoToUtc(targetIso) - kstTodayUtc()) / DAY_MS);
}

export function dayLabel(targetIso: string): string {
  const diff = dayDiff(targetIso);
  if (diff === 0) return "D-DAY";
  if (diff > 0) return `D-${diff}`;
  return `D+${Math.abs(diff)}`;
}

export function Countdown({
  targetIso,
  className = "",
}: {
  targetIso: string;
  className?: string;
}) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setLabel(dayLabel(targetIso));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  return (
    <span className={className} suppressHydrationWarning>
      {label ?? "D–"}
    </span>
  );
}
