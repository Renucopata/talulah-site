"use client";

import { motion, useReducedMotion } from "motion/react";
import { ICON, WORDMARK } from "@/lib/logo-paths";

type IconProps = { className?: string; animate?: boolean; delay?: number; title?: string };

/** Fork-in-circle mark. With `animate`, the outline draws itself, then fills in. */
export function LogoIcon({ className, animate = false, delay = 0, title = "Talulah" }: IconProps) {
  const reduce = useReducedMotion();
  const draw = animate && !reduce;
  return (
    <svg viewBox={ICON.vb} className={className} role="img" aria-label={title}>
      <motion.path
        d={ICON.d}
        fill="currentColor"
        fillRule="evenodd"
        stroke="currentColor"
        strokeWidth={draw ? 3 : 0}
        initial={draw ? { pathLength: 0, fillOpacity: 0 } : false}
        animate={draw ? { pathLength: 1, fillOpacity: 1 } : undefined}
        transition={{
          pathLength: { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay },
          fillOpacity: { duration: 0.35, delay: delay + 0.9 },
        }}
      />
    </svg>
  );
}

export function Wordmark({ className, title = "Talulah" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={WORDMARK.vb} className={className} role="img" aria-label={title}>
      <path d={WORDMARK.d} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Stacked lockup: wordmark above icon, as in the brand assets. */
export function Logo({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-[0.18em] ${className ?? ""}`} aria-label="Talulah" role="img">
      <Wordmark className="h-[1em] w-auto" title="" />
      <LogoIcon className="h-[0.62em] w-auto" animate={animate} delay={0.2} title="" />
    </div>
  );
}
