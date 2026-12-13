"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GiftCard } from "@/components/GiftCard";

type Product = {
  productId: number;
  brand: string;
  min: number;
  max: number;
  fixed: number[];
  redeem: string;
};

type Pick = { brand: string; amount: number; reason: string };

export default function PickPage() {
  const [tab, setTab] = useState<"cat" | "who">("cat");
  const [products, setProducts] = useState<Product[]>([]);
  const [about, setAbout] = useState("");
  const [picks, setPicks] = useState<Pick[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  async function suggest() {
    setBusy(true);
    const res = await fetch("/api/suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ about, budget: 50 }),
    });
    const data = await res.json();
    setPicks(Array.isArray(data) ? data : []);
    setBusy(false);
  }

  return (
    <main className="phone flex flex-col px-5 py-6">
      <p className="text-[13px] text-muted">Pick a gift</p>
      <h1
        className="mt-1 text-[36px] font-[800] leading-none"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        Faster than your excuse.
      </h1>
      <div className="mt-5 grid grid-cols-2 rounded-full border border-line bg-white p-1">
        <button
          className="h-10 rounded-full text-[14px] font-semibold"
          style={tab === "cat" ? { background: "#12141A", color: "#fff" } : {}}
          onClick={() => setTab("cat")}
        >
          By category
        </button>
        <button
          className="h-10 rounded-full text-[14px] font-semibold"
          style={tab === "who" ? { background: "#12141A", color: "#fff" } : {}}
          onClick={() => setTab("who")}
        >
          For someone
        </button>
      </div>

      {tab === "cat" ? (
        <div className="mt-6 grid grid-cols-2 gap-4">
          {products.map((p, i) => (
            <Link
              key={p.productId}
              href={`/checkout?productId=${p.productId}&brand=${encodeURIComponent(p.brand)}&amount=${p.fixed[0] || p.min || 50}`}
            >
              <GiftCard brand={p.brand} amount={p.fixed[0] || p.min} tilt={i % 2 ? 4 : -5} />
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          <p className="text-[15px]">Who are you saving?</p>
          <input
            className="input"
            placeholder="15, into GTA, hates socks"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          <button type="button" className="btn-primary" onClick={suggest} disabled={busy}>
            {busy ? "Asking the elf…" : "Ask the elf"}
          </button>
          {picks.map((p, i) => {
            const match = products.find((x) => x.brand === p.brand);
            const amount = p.amount;
            const href = `/checkout?productId=${match?.productId || ""}&brand=${encodeURIComponent(p.brand)}&amount=${amount}`;
            return (
              <Link key={p.brand + i} href={href} className="rounded-[18px] border border-line bg-white p-3">
                <div className="mb-2 flex items-center gap-2">
                  {i === 0 && (
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">
                      ELF PICK
                    </span>
                  )}
                  <span className="text-[13px] text-muted">{p.reason}</span>
                </div>
                <GiftCard brand={p.brand} amount={amount} tilt={-3} />
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
