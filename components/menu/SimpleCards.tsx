"use client";

import { motion } from "motion/react";
import type { Section } from "@/lib/menu";
import { fadeUp } from "./motion";

type TableSection = Extract<Section, { kind: "table" }>;
type ListSection = Extract<Section, { kind: "list" }>;

/** Price grid — wings/fingers sizes, beers. */
export function PriceTable({ section }: { section: TableSection }) {
  return (
    <motion.article variants={fadeUp} className="rounded-2xl border-2 border-ink bg-paper p-4">
      <header className="mb-3 flex items-end justify-between gap-3">
        <h3 className="font-display text-2xl leading-none uppercase">{section.title}</h3>
        {section.note && (
          <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] tracking-widest text-paper uppercase">
            {section.note}
          </span>
        )}
      </header>
      <table className="w-full border-collapse text-left">
        {section.columns.length > 1 && (
          <thead>
            <tr className="font-mono text-[10px] tracking-[0.2em] text-ink/50 uppercase">
              <th className="pb-1 font-normal" />
              {section.columns.map((c) => (
                <th key={c} className="w-16 pb-1 text-right font-normal">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {section.rows.map((r) => (
            <tr key={r.label} className="border-t border-dashed border-ink/25">
              <td className="py-2.5 pr-2 text-[15px] font-medium">{r.label}</td>
              {r.values.map((v, i) => (
                <td key={i} className="py-2.5 text-right font-display text-xl tabular-nums">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {section.columns.length > 1 && <p className="mt-2 text-right font-mono text-[10px] tracking-[0.2em] text-ink/50 uppercase">Precios en Bs</p>}
    </motion.article>
  );
}

/** Luggage-tag style chip list — sauces, sides, shots. */
export function TagList({ section }: { section: ListSection }) {
  return (
    <motion.article variants={fadeUp} className="rounded-2xl border-2 border-dashed border-ink/50 p-4">
      <header className="mb-3 flex items-end justify-between gap-3">
        <h3 className="font-display text-2xl leading-none uppercase">{section.title}</h3>
        {section.note && <span className="font-mono text-[10px] tracking-widest text-ink/60 uppercase">{section.note}</span>}
      </header>
      <ul className="flex flex-wrap gap-2">
        {section.items.map((it) => (
          <li
            key={it.name}
            className="flex items-center gap-1.5 rounded-full border-2 border-ink py-1.5 pr-3.5 pl-2 text-sm font-semibold uppercase"
          >
            <span className="size-2 rounded-full bg-ink" aria-hidden />
            {it.name}
            {it.heat ? (
              <span className="ml-0.5 flex" role="img" aria-label={`Picante nivel ${it.heat}`}>
                {Array.from({ length: it.heat }, (_, k) => (
                  <svg key={k} viewBox="0 0 24 24" className="size-4 fill-ink" aria-hidden>
                    <path d="M12 2c1 3.5 5 5.6 5 11a5 5 0 0 1-10 0c0-2.3 1-4 2.4-5.3.2 1.6.9 2.8 2.1 3.3C11 8.4 10.8 5.2 12 2Z" />
                  </svg>
                ))}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
