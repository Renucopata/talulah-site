"use client";

import { motion } from "motion/react";
import { SplitFlap } from "@/components/brand/SplitFlap";
import { TravelIcon } from "@/components/brand/TravelIcon";
import type { Section } from "@/lib/menu";
import { fadeUp } from "./motion";

type BoardSection = Extract<Section, { kind: "board" }>;

/** Airport departure board (burgers). Names flip in with split-flap when scrolled into view. */
export function DepartureBoard({ section }: { section: BoardSection }) {
  return (
    <motion.article variants={fadeUp} className="overflow-hidden rounded-2xl bg-ink text-paper shadow-[0_18px_40px_-20px_rgb(10_10_10/0.7)]">
      <header className="border-b border-paper/15 p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border-2 border-paper">
            <TravelIcon kind="plane" className="size-5 rotate-12" />
          </span>
          <SplitFlap text={section.title} tiles tileClassName="bg-paper/15 text-paper" className="text-[15px] sm:text-xl" />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] text-paper/60 uppercase">
          <span>Salidas · Departures</span>
          {section.note && <span className="rounded-full border border-paper/40 px-2 py-0.5 text-paper">{section.note}</span>}
        </div>

        {section.prices && (
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {section.prices.map((p) => (
              <div key={p.label} className="rounded-md bg-paper/10 px-2 py-2 text-center">
                <div className="font-mono text-[10px] tracking-widest text-paper/60 uppercase">{p.label}</div>
                <div className="font-display text-2xl leading-none">{p.price}</div>
              </div>
            ))}
          </div>
        )}
      </header>

      <ul className="divide-y divide-paper/10">
        {section.items.map((item, i) => (
          <li key={item.name} className="grid grid-cols-[1fr_auto] items-start gap-3 px-4 py-3.5">
            <div className="min-w-0">
              <SplitFlap text={item.name} delay={i * 120} className="block text-[17px] leading-tight font-semibold tracking-wide" />
              {item.desc && <p className="mt-1 text-[13px] leading-snug text-paper/60">{item.desc}</p>}
            </div>
            <span className="mt-0.5 rounded-[4px] bg-paper px-2 py-1 font-mono text-sm font-bold text-ink tabular-nums">
              {item.origin ?? `${item.price}`}
            </span>
          </li>
        ))}
      </ul>
      {!section.prices && (
        <p className="border-t border-paper/10 px-4 py-2 text-right font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
          Precios en Bs
        </p>
      )}
    </motion.article>
  );
}
