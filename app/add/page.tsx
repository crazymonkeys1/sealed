"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATALOG_BRANDS } from "@/lib/brands";
import { OpPill } from "@/components/OpPill";

export default function AddPage() {
  const router = useRouter();
  const [brand, setBrand] = useState("PlayStation");
  const [amount, setAmount] = useState("50");
  const [code, setCode] = useState("");
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand, amount, code, pin }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Could not add");
      return;
    }
    router.push("/wallet");
  }

  return (
    <form className="phone flex flex-col px-5 py-6" onSubmit={onSubmit}>
      <p className="text-[13px] text-muted">Add your gift card</p>
      <h1
        className="mt-1 text-[36px] font-[800] leading-none tracking-tight"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        Looks planned.
      </h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {CATALOG_BRANDS.map((b) => (
          <button
            key={b}
            type="button"
            className="chip"
            data-on={brand === b}
            onClick={() => setBrand(b)}
          >
            {b}
          </button>
        ))}
      </div>
      <label className="mt-6 text-[13px] text-muted">Amount</label>
      <input
        className="input mt-1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        inputMode="numeric"
      />
      <label className="mt-4 text-[13px] text-muted">Code</label>
      <input
        className="input mt-1 font-mono tracking-wide"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        type="password"
        autoComplete="off"
        required
      />
      <label className="mt-4 text-[13px] text-muted">PIN (optional)</label>
      <input
        className="input mt-1 font-mono"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        type="password"
        autoComplete="off"
      />
      <p className="mt-4 text-[13px] text-muted">
        Goes straight into a 1Password vault. We never keep the code.
      </p>
      <div className="mt-4">
        <OpPill>Codes secured with 1Password</OpPill>
      </div>
      {error && <p className="mt-4 text-[14px] text-danger">{error}</p>}
      <button className="btn-primary mt-auto" disabled={busy}>
        {busy ? "Sealing…" : "Add to my wallet"}
      </button>
    </form>
  );
}
