import { brandStyle } from "@/lib/brands";

export function GiftCard({
  brand,
  amount,
  className = "",
  tilt = -6,
  compact = false,
}: {
  brand: string;
  amount?: string | number;
  className?: string;
  tilt?: number;
  compact?: boolean;
}) {
  const { bg, text } = brandStyle(brand);
  const letter = (brand[0] || "?").toUpperCase();
  return (
    <div
      className={`relative overflow-hidden border-[2px] border-ink ${className}`}
      style={{
        background: bg,
        color: text,
        aspectRatio: "1 / 0.63",
        borderRadius: 18,
        boxShadow: "6px 6px 0 #12141A",
        transform: `rotate(${tilt}deg)`,
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute font-[800] leading-none"
        style={{
          fontFamily: "var(--font-bricolage)",
          fontSize: compact ? "7rem" : "9.4rem",
          right: "-8%",
          bottom: "-38%",
          transform: "skewX(-12deg)",
          color: "rgba(255,255,255,0.26)",
        }}
      >
        {letter}
      </span>
      <div
        className="absolute top-0 bottom-0 w-[14px] bg-accent border-x-2 border-ink"
        style={{ left: "70%" }}
      />
      <div
        className="absolute left-0 right-0 h-[12px] bg-accent border-y-2 border-ink"
        style={{ top: "36%" }}
      />
      <div
        className="absolute h-5 w-8 rounded-full bg-accent border-2 border-ink"
        style={{ left: "66%", top: "28%", transform: "rotate(-35deg)" }}
      />
      <div
        className="absolute h-5 w-8 rounded-full bg-accent border-2 border-ink"
        style={{ left: "72%", top: "28%", transform: "rotate(35deg)" }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        <p
          className="text-[22px] font-[800] leading-none tracking-tight"
          style={{ fontFamily: "var(--font-bricolage)" }}
        >
          {brand}
        </p>
        {amount !== undefined && amount !== "" && (
          <p
            className="text-[28px] font-[800] leading-none"
            style={{ fontFamily: "var(--font-bricolage)" }}
          >
            ${amount}
          </p>
        )}
      </div>
    </div>
  );
}
