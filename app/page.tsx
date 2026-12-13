import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { GiftCard } from "@/components/GiftCard";
import { OpPill } from "@/components/OpPill";

const FAN = [
  { brand: "PlayStation", amount: 50, tilt: -14 },
  { brand: "Amazon", amount: 25, tilt: -5 },
  { brand: "Xbox", amount: 50, tilt: 6 },
  { brand: "Spotify", amount: 15, tilt: 14 },
];

const GIF =
  "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmFtMDBpNXczYXY3cGszc3pmMDJxeWxqcHVjcDFkeHp5a2UyOTIxZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/14aUO0Mf7dWDXW/giphy.gif";

export default function Home() {
  return (
    <main className="phone flex flex-col items-center px-5 pb-8 pt-6 text-center">
      <Countdown />
      <div className="gif-blob">
        <img src={GIF} alt="" />
      </div>
      <h1
        className="mt-5 w-full text-[clamp(40px,11vw,56px)] font-[800] leading-[0.95] tracking-[-1.4px]"
        style={{ fontFamily: "var(--font-bricolage)" }}
      >
        You forgot.
        <br />
        Again.
      </h1>
      <div
        className="mt-4 inline-block bg-ink px-4 py-2 text-[clamp(18px,5.4vw,22px)] font-[800] text-white"
        style={{
          fontFamily: "var(--font-bricolage)",
          transform: "rotate(-3deg)",
        }}
      >
        We&apos;ve got your back.
      </div>
      <p className="mt-5 max-w-[30ch] text-[15px] leading-[1.45] text-muted">
        Gift cards in 30 seconds, sealed with 1Password. Looks planned.
        Wasn&apos;t.
      </p>

      <section className="fan" aria-hidden>
        <div className="fan-cards">
          {FAN.map((c) => (
            <div key={c.brand} className="fan-card">
              <GiftCard brand={c.brand} amount={c.amount} tilt={c.tilt} compact />
            </div>
          ))}
        </div>
        <div className="fan-track">
          <div className="ticker flex w-[200%] gap-8 whitespace-nowrap py-2.5 font-mono text-[12px] font-semibold tracking-wider">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex gap-8">
                <span>100% LAST MINUTE</span>
                <span>✶</span>
                <span>NOBODY WILL KNOW</span>
                <span>✶</span>
                <span>NO SHIPPING</span>
                <span>✶</span>
                <span>100% LAST MINUTE</span>
                <span>✶</span>
                <span>NOBODY WILL KNOW</span>
                <span>✶</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-auto flex w-full flex-col items-center gap-4 pt-6">
        <OpPill>Codes secured with 1Password</OpPill>
        <Link href="/pick" className="btn-primary">
          Save my Christmas
        </Link>
        <Link
          href="/add"
          className="text-[15px] underline decoration-line underline-offset-4"
        >
          I already have a gift card
        </Link>
      </div>
    </main>
  );
}
