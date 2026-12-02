"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LogoIcon, Wordmark } from "@/components/brand/Logo";
import { PillButton } from "@/components/brand/PillButton";
import { Ticker } from "@/components/brand/Ticker";
import { useIntroDone } from "./Intro";
import { OpenBadge } from "./OpenBadge";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const tapeA = useTransform(scrollYProgress, [0, 1], [-4, reduce ? -4 : -10]);
  const tapeB = useTransform(scrollYProgress, [0, 1], [3, reduce ? 3 : 9]);

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <section ref={ref} id="inicio" className="bg-grid relative flex min-h-svh flex-col overflow-hidden">
      {/* top bar */}
      <motion.div {...show(0)} className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-6">
        <span className="flex items-center gap-2">
          <LogoIcon className="size-8" />
          <span className="font-mono text-[10px] leading-tight tracking-[0.25em] uppercase">
            La Paz
            <br />
            Bolivia
          </span>
        </span>
        <OpenBadge />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 pt-10 pb-40 sm:px-8">
        <motion.p {...show(0.05)} className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Gate T-01 · Salida: tu mesa
        </motion.p>

        <motion.div style={{ y: wordY }} className="mt-4">
          <div className="overflow-hidden pb-1">
            <motion.div
              initial={{ y: "105%" }}
              animate={ready ? { y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              <Wordmark className="h-auto w-full" />
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-6 font-display uppercase">
          <motion.p {...show(0.3)} className="text-[clamp(1.6rem,8vw,3rem)] leading-none">
            Para quienes exploran
          </motion.p>
          <motion.p {...show(0.4)} className="mt-1 inline-block bg-ink px-3 pt-1 pb-0.5 text-[clamp(2.2rem,12vw,4.5rem)] leading-none text-paper">
            el mundo
          </motion.p>
        </div>

        <motion.div {...show(0.55)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <PillButton href="/reservas" magnetic fullWidth>
            Reservar mesa
          </PillButton>
          <PillButton href="#menu" variant="outline" fullWidth>
            Ver menú
          </PillButton>
        </motion.div>
      </div>

      {/* crossing tapes */}
      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 0.7, duration: 0.6 }} className="pointer-events-none absolute inset-x-0 bottom-10">
        <motion.div style={{ rotate: tapeA }}>
          <Ticker angle={0} duration={45} />
        </motion.div>
        <motion.div style={{ rotate: tapeB }} className="-mt-4">
          <Ticker angle={0} inverted reverse duration={38} />
        </motion.div>
      </motion.div>
    </section>
  );
}
