"use client";

import { useEffect, useState } from "react";

function formatDateTime(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}/${m}/${day} ${h}:${min}:${s}`;
}

export function LiveDateTimeChip() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      suppressHydrationWarning
      className="shrink-0 rounded-full border border-white/10 bg-[#111111] px-5 py-2 text-sm tabular-nums text-white/80"
    >
      {formatDateTime(now)}
    </div>
  );
}
