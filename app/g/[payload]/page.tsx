"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { GiftCard } from "@/components/GiftCard";
import { OpPill } from "@/components/OpPill";

type Payload = {
  from: string;
  to: string;
  message: string;
  brand: string;
  amount: string;
  redeem: string;
};

function decode(raw: string): Payload | null {
  try {
    const pad = raw.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(pad);
    return JSON.parse(json) as Payload;
  } catch {
    return null;
  }
}

export default function GiftPage() {
  const { payload } = useParams<{ payload: string }>();
  const data = useMemo(() => decode(decodeURIComponent(payload)), [payload]);
  const [phase, setPhase] = useState<"closed" | "open" | "after">("closed");
  const [share, setShare] = useState("");

  useEffect(() => {
    setShare(window.location.hash.replace(/^#/, ""));
  }, []);

  useEffect(() => {
    if (phase !== "open") return;
    const t = setTimeout(() => {
      if (share) {
        window.location.href = share;
      } else {
        setPhase("after");
      }
    }, 1200);
    return () => clearTimeout(t);
  }, [phase, share]);

  if (!data) {
    return (
      <main className="phone flex items-center justify-center bg-ink px-6 text-white">
        This ribbon is empty.
      </main>
    );
  }

  if (phase === "open") {
    return (
      <main className="phone relative overflow-hidden bg-ink px-5 py-10 text-white">
        <div className="confetti pointer-events-none absolute inset-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 17) % 100}%`,
                background: i % 2 ? "#D7FF3E" : "#fff",
                animationDelay: `${(i % 7) * 0.18}s`,
              }}
            />
          ))}
        </div>
        <p className="text-center text-[13px] text-white/70">Unwrapping…</p>
        <div className="mx-auto mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-2/3 bg-accent" />
        </div>
        <div className="relative mx-auto mt-16 w-[72%]">
          <div className="lid-fly absolute inset-x-6 -top-8 h-10 rounded-t-[18px] bg-accent" />
          <div className="card-rise">
            <GiftCard brand={data.brand} amount={data.amount} tilt={-2} />
          </div>
        </div>
      </main>
    );
  }

  if (phase === "after") {
    return (
      <main className="phone flex flex-col bg-ink px-5 py-8 text-white">
        <p className="text-[13px] text-white/60">Where to use it</p>
        <div className="pop-in mt-6">
          <GiftCard brand={data.brand} amount={data.amount} tilt={-4} />
        </div>
        <p className="mt-6 text-[16px] leading-relaxed text-white/80">
          {data.redeem || "The code lives on 1Password’s page. We never see it here."}
        </p>
        <p className="mt-4 text-[14px] text-white/50">
          Missing the 1Password link? Ask the sender for a new one.
        </p>
      </main>
    );
  }

  return (
    <main className="phone flex flex-col bg-ink px-5 py-8 text-white">
      <div className="shake mx-auto mt-8 flex h-36 w-36 items-end justify-center">
        <div className="relative h-28 w-28">
          <div className="absolute inset-x-2 bottom-0 h-16 rounded-b-xl bg-[#1e2230] shadow-[0_0_40px_#d7ff3e55]" />
          <div className="absolute inset-x-0 top-6 h-12 rounded-t-xl bg-accent" />
          <div className="absolute left-1/2 top-4 h-20 w-3 -translate-x-1/2 bg-ink" />
        </div>
      </div>
      <h1
        className="mt-8 text-center text-[32px] font-[800] leading-tight"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        {data.from} sent you something.
      </h1>
      {data.message && (
        <blockquote
          className="mt-4 text-center text-[22px] text-accent"
          style={{ fontFamily: "var(--font-caveat)" }}
        >
          “{data.message}”
        </blockquote>
      )}
      <p className="mt-6 text-center text-[15px] text-white/70">
        It opens <strong className="text-white">once</strong>. After that the code is gone for good.
        1Password will send a 6-digit check to {data.to}.
      </p>
      <div className="mt-5 flex justify-center">
        <OpPill dark>Locked by 1Password until you open it</OpPill>
      </div>
      <button className="btn-primary mt-auto" onClick={() => setPhase("open")}>
        Untie the ribbon
      </button>
    </main>
  );
}
