"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { TravelIcon } from "@/components/brand/TravelIcon";

const COPY =
  "Talulah es una escala en tu viaje. Una mesa donde se cruzan sabores de Bolivia, México, Estados Unidos, Francia, Brasil y Argentina. Sin pasaporte, sin filas: solo hambre de explorar.";
const BOLD = new Set(["escala", "viaje.", "explorar."]);
const ROUTE = ["BO", "MX", "US", "FR", "BR", "AR"];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={BOLD.has(word) ? "bg-ink px-1 text-paper" : ""}>
      {word}
    </motion.span>
  );
}

/** "La Gran Escala" — words light up as you scroll; a plane flies the route underneath. */
export function Concept() {
  const reduce = useReducedMotion();
  const textRef = useRef<HTMLParagraphElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.5"] });
  const { scrollYProgress: routeProgress } = useScroll({ target: routeRef, offset: ["start 0.95", "end 0.55"] });
  const planeX = useTransform(routeProgress, [0, 1], ["0%", "100%"]);
  const words = COPY.split(" ");

  return (
    <section id="concepto" className="relative bg-paper px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">La gran escala · Layover</p>
        <p ref={textRef} className="mt-5 flex flex-wrap gap-x-[0.28em] gap-y-1 font-display text-[clamp(2rem,9vw,3.75rem)] leading-[1.02] uppercase">
          {words.map((w, i) =>
            reduce ? (
              <span key={i} className={BOLD.has(w) ? "bg-ink px-1 text-paper" : ""}>
                {w}
              </span>
            ) : (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            )
          )}
        </p>

        {/* flight route */}
        <div ref={routeRef} className="mt-16">
          <div className="relative mx-3">
            <div className="h-px border-t-2 border-dashed border-ink/40" />
            <motion.div style={{ left: reduce ? "100%" : planeX }} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 bg-paper px-1">
              <TravelIcon kind="plane" className="size-7 rotate-45" />
            </motion.div>
          </div>
          <ol className="mt-5 flex justify-between font-mono text-xs font-bold tracking-widest">
            {ROUTE.map((c) => (
              <li key={c} className="flex flex-col items-center gap-1">
                <span className="size-2 rounded-full bg-ink" />
                {c}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
