"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GiftCard } from "@/components/GiftCard";

type Gift = { itemId: string; brand: string; amount: string; status: string; to?: string };

export default function WalletPage() {
  const [ready, setReady] = useState<Gift[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/wallet")
      .then((r) => r.json())
      .then((d) => {
        setReady(d.ready || []);
        if (d.error) setError(d.error);
      })
      .catch(() => setError("Wallet unavailable"));
  }, []);

  const total = ready.reduce((s, g) => s + Number(g.amount || 0), 0);

  return (
    <main className="phone flex flex-col px-5 py-6">
      <p className="text-[13px] text-muted">Your gifts</p>
      <h1
        className="mt-1 text-[34px] font-[800] leading-tight"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        ${total || 0} ready to give. Very planned.
      </h1>
      {error && (
        <p className="mt-3 text-[13px] text-danger">
          {error}. Add a service account token in `.env.local`.
        </p>
      )}
      <div className="relative mt-8 min-h-[220px]">
        {ready.length === 0 && (
          <p className="text-muted">Empty wallet. Add a card or buy one.</p>
        )}
        {ready.map((g, i) => (
          <div
            key={g.itemId}
            className="absolute w-full"
            style={{ top: i * 52, zIndex: i }}
          >
            <GiftCard brand={g.brand} amount={g.amount} tilt={i % 2 ? 4 : -5} />
            <span className="absolute right-3 top-3 rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold uppercase text-white">
              ready
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-40">
        {ready[0] && (
          <Link
            href={`/send/${ready[0].itemId}?brand=${encodeURIComponent(ready[0].brand)}&amount=${ready[0].amount}`}
            className="btn-primary"
          >
            Send the {ready[0].brand} ${ready[0].amount}
          </Link>
        )}
        <Link href="/add" className="text-center underline underline-offset-4">
          Add another
        </Link>
        <Link href="/dashboard" className="text-center text-[13px] text-muted">
          Dashboard
        </Link>
      </div>
    </main>
  );
}
