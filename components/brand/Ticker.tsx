type TickerProps = {
  text?: string;
  /** Rotation in degrees — the IG stories use a slight diagonal tape. */
  angle?: number;
  reverse?: boolean;
  inverted?: boolean;
  duration?: number;
  className?: string;
};

/** Diagonal "TALULAH - TALULAH" tape marquee. */
export function Ticker({
  text = "TALULAH",
  angle = -3,
  reverse = false,
  inverted = false,
  duration = 40,
  className = "",
}: TickerProps) {
  const items = Array.from({ length: 14 }, (_, i) => i);
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {items.map((i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className={i % 3 === 0 ? "font-black" : "font-normal"}>{text}</span>
          <span className="mx-3 opacity-70">—</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`relative w-[120%] -translate-x-[8%] overflow-hidden border-y py-2 text-sm uppercase tracking-wide ${
        inverted ? "border-paper bg-ink text-paper" : "border-ink bg-paper text-ink"
      } ${className}`}
      style={{ rotate: `${angle}deg` }}
      role="presentation"
    >
      <div
        className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row}
        {row}
      </div>
    </div>
  );
}
