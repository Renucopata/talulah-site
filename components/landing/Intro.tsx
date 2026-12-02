"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useState } from "react";
import { LogoIcon, Wordmark } from "@/components/brand/Logo";
import { INTRO_STORAGE_KEY } from "@/lib/intro";

const IntroContext = createContext(true);

/** True once the intro has finished (or was skipped) — hero entrance animations wait for it. */
export const useIntroDone = () => useContext(IntroContext);

const DURATION = 1900; // ms the overlay stays before lifting

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [playing, setPlaying] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-intro-seen")) {
      setPlaying(false);
      setDone(true);
      return;
    }
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {}
      setPlaying(false);
    }, DURATION);
    return () => clearTimeout(t);
  }, []);

  return (
    <IntroContext.Provider value={done}>
      <AnimatePresence onExitComplete={() => setDone(true)}>
        {playing && (
          <motion.div
            key="intro"
            data-intro
            aria-hidden
            className="bg-grid fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6"
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <LogoIcon animate className="size-24 text-ink" title="" />
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.75, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Wordmark className="h-12 w-auto text-ink" title="" />
              </motion.div>
            </div>
            <div className="w-40">
              <div className="h-[3px] overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  className="h-full origin-left bg-ink"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: DURATION / 1000 - 0.1, ease: "easeInOut" }}
                />
              </div>
              <p className="mt-2 text-center font-mono text-[10px] tracking-[0.3em] text-ink/60 uppercase">Embarcando…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </IntroContext.Provider>
  );
}
