"use client";

import { motion } from "motion/react";
import { SplitFlap } from "@/components/brand/SplitFlap";
import { fmt, HOURS_DISPLAY } from "@/lib/hours";
import { useOpenStatus } from "@/lib/use-open-status";
import { OpenBadge } from "./OpenBadge";

/** Opening hours as a departure board; today's row is highlighted. */
export function Hours() {
  const s = useOpenStatus();
  return (
    <section id="horarios" className="bg-grid px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Horario de atención</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-[clamp(3rem,15vw,6rem)] leading-[0.85] uppercase">Horarios</h2>
          <OpenBadge />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
          className="mt-8 overflow-hidden rounded-2xl bg-ink text-paper shadow-[0_18px_40px_-20px_rgb(10_10_10/0.7)]"
        >
          <div className="flex justify-between border-b border-paper/15 px-4 py-2.5 font-mono text-[10px] tracking-[0.25em] text-paper/50 uppercase">
            <span>Días</span>
            <span>Horario</span>
          </div>
          <ul className="divide-y divide-paper/10">
            {HOURS_DISPLAY.map((row, i) => {
              const today = s !== null && row.days.includes(s.day);
              return (
                <li key={row.label} className={`px-4 py-4 transition-colors ${today ? "bg-paper/10" : ""}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl leading-none uppercase">{row.label}</span>
                    {today && <span className="rounded-[3px] bg-paper px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">HOY</span>}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {row.ranges.map((r, k) => (
                      <SplitFlap
                        key={k}
                        text={`${fmt(r.open)} - ${fmt(r.close)}`}
                        delay={i * 140 + k * 80}
                        className="text-[15px] tracking-wider text-paper/90"
                      />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-paper/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
            Hora local La Paz (BOT · UTC−4)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
