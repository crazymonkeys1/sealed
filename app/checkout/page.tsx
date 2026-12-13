"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { GiftCard } from "@/components/GiftCard";
import { OpPill } from "@/components/OpPill";

function CheckoutInner() {
  const params = useSearchParams();
  const router = useRouter();
  const brand = params.get("brand") || "PlayStation";
  const productId = params.get("productId") || "";
  const [amount, setAmount] = useState(params.get("amount") || "50");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pay() {
    setBusy(true);
    setError("");
    const res = await fetch("/api/buy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: Number(productId), amount: Number(amount) }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Sandbox buy failed. Add a card by hand instead.");
      return;
    }
    router.push("/wallet");
  }

  return (
    <main className="phone flex flex-col px-5 py-6">
      <p className="text-[13px] text-muted">Checkout</p>
      <h1
        className="mt-1 text-[36px] font-[800] leading-none"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        Looks planned.
      </h1>
      <div className="mt-8 px-6">
        <GiftCard brand={brand} amount={amount} tilt={-7} />
      </div>
      <div className="mt-6 flex gap-2">
        {["25", "50", "100"].map((n) => (
          <button
            key={n}
            className="chip flex-1"
            data-on={amount === n}
            onClick={() => setAmount(n)}
          >
            ${n}
          </button>
        ))}
      </div>
      <ul className="mt-6 space-y-2 text-[15px] text-muted">
        <li>Arrives: in seconds</li>
        <li>Code goes to: a 1Password vault</li>
        <li>Region: US</li>
      </ul>
      <div className="mt-4">
        <OpPill>Codes secured with 1Password</OpPill>
      </div>
      {error && <p className="mt-4 text-[14px] text-danger">{error}</p>}
      <button className="btn-primary mt-auto" onClick={pay} disabled={busy || !productId}>
        {busy ? "Buying…" : `Pay $${amount}`}
      </button>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutInner />
    </Suspense>
  );
}
