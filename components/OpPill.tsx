export function OpPill({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] ${
        dark
          ? "border-white/20 bg-white/10 text-white"
          : "border-line bg-white text-ink"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#0572EC" />
        <path
          d="M16.2 7.2c-3.4 0-5.6 1.9-5.6 5 0 1.7.7 3 1.9 3.9L9.2 24.8h3.4l1.1-3.4h4.6l1.1 3.4h3.4l-3.4-8.7c1.2-.9 1.9-2.2 1.9-3.9 0-3.1-2.2-5-5.5-5zm0 3c1.5 0 2.4.8 2.4 2.1s-.9 2.1-2.4 2.1-2.4-.8-2.4-2.1.9-2.1 2.4-2.1z"
          fill="#fff"
        />
      </svg>
      {children}
    </span>
  );
}
