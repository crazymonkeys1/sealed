"use client";

import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { GiftCard } from "@/components/GiftCard";

const NAMES = ["Leo", "Mom", "Grandma"];
const TONES = ["warm", "funny", "short"];

function SendInner() {
  const { itemId } = useParams<{ itemId: string }>();
  const q = useSearchParams();
  const brand = q.get("brand") || "Gift";
  const amount = q.get("amount") || "50";
  const [name, setName] = useState("Leo");
  const [email, setEmail] = useState("");
  const [tone, setTone] = useState("warm");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [giftUrl, setGiftUrl] = useState("");

  const note = useMemo(
    () => (email ? `Only ${email} can open it, once, within 7 days.` : "Only they can open it, once, within 7 days."),
    [email],
  );

  async function elfWrite() {
    const res = await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, brand, amount, tone }),
    });
    const data = await res.json();
    if (data.message) setMessage(data.message);
  }

  async function send() {
    setBusy(true);
    setError("");
    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, email, name, message, from: "Jordan" }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Could not share");
      return;
    }
    setGiftUrl(data.giftUrl);
    if (navigator.share) {
      await navigator.share({ title: "A sealed gift", url: data.giftUrl }).catch(() => {});
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(giftUrl);
  }

  return (
    <main className="phone flex flex-col px-5 py-6">
      <p className="text-[13px] text-muted">Who gets saved?</p>
      <h1
        className="mt-1 text-[36px] font-[800] leading-none"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        Seal and send.
      </h1>
      <div className="mt-5 w-[70%]">
        <GiftCard brand={brand} amount={amount} tilt={-5} compact />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {NAMES.map((n) => (
          <button key={n} className="chip" data-on={name === n} onClick={() => setName(n)}>
            {n}
          </button>
        ))}
      </div>
      <input
        className="input mt-3"
        placeholder="Their name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input mt-3"
        placeholder="their@email.com"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="mt-4 flex items-center justify-between">
        <p className="text-[13px] text-muted">the elf wrote this, you take the credit</p>
        <div className="flex gap-1">
          {TONES.map((t) => (
            <button key={t} className="chip" data-on={tone === t} onClick={() => setTone(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <textarea
        className="mt-2 min-h-[90px] rounded-[14px] border border-line bg-white p-3 text-[15px]"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tap the elf, then edit."
      />
      <button type="button" className="mt-2 text-left text-[13px] underline" onClick={elfWrite}>
        Let the elf write it
      </button>
      <p className="mt-3 text-[13px] text-muted">{note}</p>
      {error && <p className="mt-3 text-[14px] text-danger">{error}</p>}
      {giftUrl ? (
        <div className="mt-auto flex flex-col gap-2">
          <p className="break-all rounded-[14px] border border-line bg-white p-3 font-mono text-[12px]">
            {giftUrl}
          </p>
          <button className="btn-primary" type="button" onClick={copy}>
            Copy the one-time link
          </button>
        </div>
      ) : (
        <button className="btn-primary mt-auto" disabled={busy || !email} onClick={send}>
          {busy ? "Sealing…" : "Seal and send"}
        </button>
      )}
    </main>
  );
}

export default function SendPage() {
  return (
    <Suspense>
      <SendInner />
    </Suspense>
  );
}
