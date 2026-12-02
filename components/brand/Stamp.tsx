"use client";

import { motion, useReducedMotion } from "motion/react";

type StampProps = {
  children: React.ReactNode;
  /** final rotation, degrees */
  rotate?: number;
  shape?: "rect" | "round";
  className?: string;
  /** Slam in immediately on mount rather than when scrolled into view. */
  immediate?: boolean;
  delay?: number;
};

/** Passport-style ink stamp that "thunks" into place. */
export function Stamp({ children, rotate = -8, shape = "rect", className = "", immediate = false, delay = 0 }: StampProps) {
  const reduce = useReducedMotion();
  const from = { opacity: 0, scale: 2.2, rotate: rotate - 14 };
  const to = { opacity: 1, scale: 1, rotate };
  const transition = { type: "spring" as const, stiffness: 520, damping: 22, mass: 0.9, delay };

  return (
    <motion.div
      initial={reduce ? false : from}
      {...(immediate
        ? { animate: to }
        : { whileInView: to, viewport: { once: true, margin: "-10% 0px" } })}
      transition={transition}
      style={reduce ? { rotate } : undefined}
      className={`inline-flex items-center justify-center border-[3px] border-current p-1 font-display uppercase mix-blend-multiply ${
        shape === "round" ? "aspect-square rounded-full" : "rounded-md"
      } ${className}`}
    >
      <div
        className={`flex h-full w-full flex-col items-center justify-center border border-current px-3 py-1.5 text-center ${
          shape === "round" ? "rounded-full" : "rounded-[3px]"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
