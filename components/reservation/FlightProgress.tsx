"use client";

import { motion } from "motion/react";
import { TravelIcon } from "@/components/brand/TravelIcon";

const STEPS = ["Pasajeros", "Fecha y hora", "Tus datos"];

/** ●——●——● progress with a plane that flies between steps. */
export function FlightProgress({ step }: { step: number }) {
  const pct = (Math.min(step, STEPS.length - 1) / (STEPS.length - 1)) * 100;
  return (
    <div className="px-3" aria-label={`Paso ${Math.min(step + 1, 3)} de 3`}>
      <div className="relative h-8">
        <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-ink/25" />
        <motion.div
          className="absolute top-1/2 left-0 h-0.5 -translate-y-px bg-ink"
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink transition-colors duration-300 ${
              i <= step ? "bg-ink" : "bg-paper"
            }`}
            style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }}
          />
        ))}
        <motion.div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper p-1"
          animate={{ left: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        >
          <TravelIcon kind="plane" className="size-6 rotate-45" />
        </motion.div>
      </div>
      <ol className="mt-1 grid grid-cols-3 font-mono text-[10px] tracking-[0.15em] uppercase">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className={`${i === 0 ? "text-left" : i === 1 ? "text-center" : "text-right"} ${i <= step ? "text-ink" : "text-ink/40"} transition-colors`}
          >
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
