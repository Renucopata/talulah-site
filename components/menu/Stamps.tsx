"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Section } from "@/lib/menu";

type StampSection = Extract<Section, { kind: "stamps" }>;
type PostageSection = Extract<Section, { kind: "postage" }>;

const ROT = [-4, 3, -2, 5, -5, 2, -3, 4];
const FRAME = ["border-[3px] border-double rounded-lg", "border-2 rounded-[22px]", "border-[3px] border-double rounded-[40%/28%]", "border-2 border-dashed rounded-md"];

/** Passport stamps (cocktails). Each one "thunks" in when scrolled into view. */
export function StampGrid({ section }: { section: StampSection }) {
  const reduce = useReducedMotion();
  return (
    <section>
      <header className="mb-5 flex items-end gap-3">
        <h3 className="font-display text-3xl leading-[0.9] uppercase">{section.title}</h3>
        <motion.span
          initial={reduce ? false : { scale: 2, opacity: 0, rotate: -20 }}
          whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          className="shrink-0 rounded-md border-[3px] border-ink px-2 py-0.5 font-display text-2xl"
        >
          {section.price} BS
        </motion.span>
      </header>

      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
        {section.items.map((item, i) => {
          const rotate = ROT[i % ROT.length];
          return (
            <motion.div
              key={item.name}
              initial={reduce ? false : { opacity: 0, scale: 1.8, rotate: rotate - 12 }}
              whileInView={{ opacity: 1, scale: 1, rotate }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ type: "spring", stiffness: 480, damping: 22, delay: (i % 2) * 0.08 }}
              style={reduce ? { rotate } : undefined}
              className={`flex flex-col items-center justify-center border-ink p-1 text-center ${FRAME[i % FRAME.length]}`}
            >
              <div className="flex w-full flex-1 flex-col items-center justify-center gap-1 rounded-[inherit] border border-ink/50 px-2 py-3">
                <span className="font-mono text-[9px] tracking-[0.25em] text-ink/60 uppercase">★ {item.origin} ★</span>
                <span className="font-display text-[1.35rem] leading-none uppercase">{item.name}</span>
                <span className="text-[11px] leading-tight text-ink/70">{item.desc}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/** Postage stamps with perforated edges (special drinks). */
export function PostageGrid({ section }: { section: PostageSection }) {
  const reduce = useReducedMotion();
  return (
    <section>
      <header className="mb-5">
        <h3 className="font-display text-3xl leading-[0.9] uppercase">{section.title}</h3>
        {section.note && (
          <p className="mt-2 inline-block rounded-full bg-ink px-3 py-1 font-mono text-[11px] tracking-widest text-paper uppercase">
            {section.note}
          </p>
        )}
      </header>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {section.items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={reduce ? false : { opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ type: "spring", stiffness: 240, damping: 22, delay: (i % 2) * 0.06 }}
            className="postage"
          >
            <div className="relative flex h-full flex-col overflow-hidden border border-ink bg-paper p-3">
              {/* postmark */}
              <svg aria-hidden viewBox="0 0 60 60" className="pointer-events-none absolute -top-3 -right-3 size-16 text-ink/15">
                <circle cx="30" cy="30" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="30" cy="30" r="16" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M0 44c5-4 10 4 15 0s10 4 15 0 10 4 15 0 10 4 15 0" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="font-display text-3xl leading-none">
                {item.price}
                <span className="ml-0.5 text-base">BS</span>
              </span>
              <span className="mt-2 font-display text-lg leading-tight uppercase">{item.name}</span>
              <span className="mt-1 text-[11px] leading-snug text-ink/65">{item.desc}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
