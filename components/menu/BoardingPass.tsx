"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { Barcode } from "@/components/brand/Barcode";
import { TICKET_LABEL, TravelIcon } from "@/components/brand/TravelIcon";
import { formatPrice, type Section } from "@/lib/menu";
import { fadeUp } from "./motion";

type PassSection = Extract<Section, { kind: "pass" }>;

/**
 * Ticket card: item column on the left, tear-off price stub on the right.
 * The stub column is a fixed width so the dashed perforation runs as one continuous line.
 */
export function BoardingPass({ section, gate }: { section: PassSection; gate: string }) {
  const icon = section.icon ?? "plane";
  return (
    <motion.article
      variants={fadeUp}
      className="relative overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-[4px_4px_0_0_var(--color-ink)]"
    >
      {/* punched notches at both ends of the perforation */}
      <span aria-hidden className="absolute -top-3 right-[4.75rem] z-10 size-6 translate-x-1/2 rounded-full border-2 border-ink bg-paper" />
      <span aria-hidden className="absolute -bottom-3 right-[4.75rem] z-10 size-6 translate-x-1/2 rounded-full border-2 border-ink bg-paper" />

      <div className="grid grid-cols-[1fr_4.75rem]">
        {/* header */}
        <header className="flex min-w-0 items-center gap-2.5 bg-ink px-4 py-3 text-paper">
          <TravelIcon kind={icon} className="size-6 shrink-0" />
          <div className="min-w-0">
            <h3 className="font-display text-2xl leading-[0.95] text-balance uppercase">{section.title}</h3>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-paper/70 uppercase">
              {TICKET_LABEL[icon]} · Gate {gate}
            </p>
          </div>
        </header>
        <div className="flex items-center justify-center border-l-2 border-dashed border-paper/50 bg-ink px-1 text-center font-mono text-[10px] leading-tight tracking-widest text-paper/80 uppercase">
          {section.note ? <span className="px-1">{section.note.replace(/·.*$/, "")}</span> : "Bs"}
        </div>

        {section.items.map((item, i) => (
          <Fragment key={item.name + i}>
            <div className={`px-4 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
              <h4 className="font-display text-xl leading-tight uppercase">{item.name}</h4>
              {item.desc && <p className="mt-1 text-[13px] leading-snug text-ink/70">{item.desc}</p>}
            </div>
            <div
              className={`flex items-center justify-center border-l-2 border-dashed border-ink/40 px-1 text-center ${
                i > 0 ? "border-t border-t-line" : ""
              }`}
            >
              {item.price !== undefined && (
                <span
                  className={`font-display leading-tight ${typeof item.price === "number" ? "text-2xl" : "text-sm whitespace-pre-line"}`}
                >
                  {typeof item.price === "number" ? item.price : formatPrice(item.price).replace(" · ", "\n")}
                </span>
              )}
            </div>
          </Fragment>
        ))}

        {/* footer */}
        <div className="flex items-center justify-between gap-2 border-t-2 border-ink px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-ink/60 uppercase">
          <span>Talulah Air</span>
          <span>LPZ → {section.title.slice(0, 3).toUpperCase()}</span>
        </div>
        <div className="flex items-center border-t-2 border-l-2 border-dashed border-t-ink border-l-ink/40 px-2 py-1.5">
          <Barcode value={gate + section.items.length} showValue={false} className="w-full [&_svg]:h-5" />
        </div>
      </div>
    </motion.article>
  );
}
