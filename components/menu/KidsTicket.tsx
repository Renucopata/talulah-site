"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Section } from "@/lib/menu";
import { fadeUp } from "./motion";

type KidsSection = Extract<Section, { kind: "kids" }>;

/** Premium ticket + island route (kids menu). The dotted route draws as you scroll. */
export function KidsTicket({ section }: { section: KidsSection }) {
  const reduce = useReducedMotion();
  return (
    <motion.article variants={fadeUp} className="overflow-hidden rounded-2xl border-2 border-ink">
      <header className="relative bg-ink p-5 pr-28 text-paper">
        <p className="font-mono text-[10px] tracking-[0.3em] text-paper/60 uppercase">{section.perk}</p>
        <h3 className="mt-1 font-display text-4xl leading-[0.9] uppercase">{section.title}</h3>
        <motion.div
          initial={reduce ? false : { scale: 2, opacity: 0, rotate: 20 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 8 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 480, damping: 18, delay: 0.2 }}
          className="absolute top-1/2 right-4 -mt-10 flex size-20 flex-col items-center justify-center rounded-full border-[3px] border-paper font-display leading-none"
        >
          <span className="text-3xl">{section.price}</span>
          <span className="text-sm">BS</span>
        </motion.div>
      </header>

      <div className="relative p-5 pl-12">
        {/* route line */}
        <motion.span
          aria-hidden
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute top-8 bottom-10 left-[1.55rem] w-0 origin-top border-l-2 border-dotted border-ink"
        />
        <ol className="space-y-6">
          {section.items.map((item, i) => (
            <motion.li
              key={item.name}
              initial={reduce ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.25 }}
              className="relative"
            >
              <span className="absolute top-0.5 -left-[2.05rem] flex size-6 items-center justify-center rounded-full border-2 border-ink bg-paper font-mono text-[11px] font-bold">
                {i + 1}
              </span>
              <h4 className="font-display text-xl leading-tight uppercase">{item.name}</h4>
              <p className="text-[13px] text-ink/70">{item.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.article>
  );
}
