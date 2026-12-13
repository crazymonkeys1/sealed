"use client";

import { useEffect, useState } from "react";

function parts() {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now > target) target.setFullYear(now.getFullYear() + 1);
  let ms = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(ms / 86400000);
  ms -= d * 86400000;
  const h = Math.floor(ms / 3600000);
  ms -= h * 3600000;
  const m = Math.floor(ms / 60000);
  return { d, h, m };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Countdown() {
  const [t, setT] = useState(parts);
  useEffect(() => {
    const id = setInterval(() => setT(parts()), 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-ink">
      <span className="blink h-1.5 w-1.5 rounded-full bg-danger" />
      CHRISTMAS IN {t.d}D {pad(t.h)}H {pad(t.m)}M
    </span>
  );
}
