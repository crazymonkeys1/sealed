"use client";

import { useEffect, useState } from "react";

type Gift = { itemId: string; brand: string; amount: string; status: string; to?: string };

export default function DashboardPage() {
  const [ready, setReady] = useState<Gift[]>([]);
  const [sent, setSent] = useState<Gift[]>([]);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    fetch("/api/wallet")
      .then((r) => r.json())
      .then((d) => {
        setReady(d.ready || []);
        setSent(d.sent || []);
      });
  }, []);

  async function relink(itemId: string) {
    const res = await fetch("/api/relink", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, email }),
    });
    const data = await res.json();
    if (data.giftUrl) {
      await navigator.clipboard.writeText(data.giftUrl);
      setNote("New link copied.");
    } else {
      setNote(data.error || "Could not relink");
    }
  }

  return (
    <main className="phone flex flex-col px-5 py-6">
      <p className="text-[13px] text-muted">Dashboard</p>
      <h1
        className="mt-1 text-[40px] font-[800] leading-none"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        Christmas, saved.
      </h1>
      <div className="mt-6 grid grid-cols-3 gap-2 text-center">
        <Stat n={sent.length} l="sent" />
        <Stat n="—" l="opened" />
        <Stat n={ready.length} l="in wallet" />
      </div>
      <input
        className="input mt-6"
        placeholder="Recipient email for a new link"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <ul className="mt-4 space-y-3">
        {sent.map((g) => (
          <li key={g.itemId} className="rounded-[16px] border border-line bg-white p-4">
            <p className="font-[800]" style={{ fontFamily: "var(--font-bricolage)" }}>
              {g.brand} ${g.amount}
            </p>
            <p className="text-[13px] text-muted">Waiting · {g.to || "sealed"}</p>
            <button
              className="mt-2 text-[13px] underline"
              disabled={!email}
              onClick={() => relink(g.itemId)}
            >
              New link
            </button>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 text-[13px]">{note}</p>}
      <p className="mt-auto pt-6 text-[13px] text-muted">
        Take back a link in the 1Password app. Do it live in the demo.
      </p>
    </main>
  );
}

function Stat({ n, l }: { n: string | number; l: string }) {
  return (
    <div className="rounded-[16px] border border-line bg-white py-4">
      <p className="text-[22px] font-[800]" style={{ fontFamily: "var(--font-bricolage)" }}>
        {n}
      </p>
      <p className="text-[12px] text-muted">{l}</p>
    </div>
  );
}
