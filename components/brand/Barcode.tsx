/** Decorative deterministic barcode generated from a string seed. */
export function Barcode({
  value,
  className = "",
  showValue = true,
}: {
  value: string;
  className?: string;
  showValue?: boolean;
}) {
  let seed = 0;
  for (const ch of value) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const bars: number[] = [];
  for (let i = 0; i < 42; i++) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    bars.push(1 + (seed % 4)); // widths 1..4
  }
  const total = bars.reduce((a, b) => a + b + 1.2, 0);
  let x = 0;

  return (
    <div className={`flex flex-col items-center ${className}`} aria-hidden>
      <svg viewBox={`0 0 ${total} 30`} preserveAspectRatio="none" className="h-8 w-full">
        {bars.map((w, i) => {
          const rect = <rect key={i} x={x} y={0} width={i % 2 === 0 ? w : w * 0.5} height={30} fill="currentColor" />;
          x += w + 1.2;
          return rect;
        })}
      </svg>
      {showValue && <span className="mt-1 font-mono text-[10px] tracking-[0.35em]">{value}</span>}
    </div>
  );
}
