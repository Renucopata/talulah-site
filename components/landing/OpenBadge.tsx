"use client";

import { DAY_NAMES, fmt } from "@/lib/hours";
import { useOpenStatus } from "@/lib/use-open-status";

/** "Abierto · cierra 22:00" / "Cerrado · abre 18:00" — live, La Paz time. */
export function OpenBadge({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  const s = useOpenStatus();

  let label = "Consultando horario…";
  let open = false;
  if (s) {
    if (s.status.open) {
      open = true;
      label = `Abierto · cierra ${fmt(s.status.closesAt)}`;
    } else if (s.status.opensAt !== null) {
      const when = s.status.opensDay === s.day ? "" : s.status.opensDay === (s.day + 1) % 7 ? "mañana " : `${DAY_NAMES[s.status.opensDay!].toLowerCase()} `;
      label = `Cerrado · abre ${when}${fmt(s.status.opensAt)}`;
    } else label = "Cerrado";
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase ${
        inverted ? "border-paper/40 text-paper" : "border-ink/30 bg-paper text-ink"
      } ${s ? "opacity-100" : "opacity-0"} transition-opacity duration-500 ${className}`}
      aria-live="polite"
    >
      <span className="relative flex size-2">
        {open && <span className={`absolute inline-flex size-full animate-ping rounded-full ${inverted ? "bg-paper" : "bg-ink"} opacity-60`} />}
        <span
          className={`relative inline-flex size-2 rounded-full ${
            open ? (inverted ? "bg-paper" : "bg-ink") : `border ${inverted ? "border-paper" : "border-ink"}`
          }`}
        />
      </span>
      {label}
    </span>
  );
}
