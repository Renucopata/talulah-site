"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ComponentProps, MouseEvent } from "react";

export function ArrowCircle({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-current transition-transform duration-300 group-hover:translate-x-1 ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]" style={{ stroke: "var(--pill-bg)" }}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

type Variant = "solid" | "outline";

type PillButtonProps = {
  href?: string;
  variant?: Variant;
  magnetic?: boolean;
  /** Stretch to the container width (mobile CTAs). */
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
} & Omit<ComponentProps<"button">, "ref">;

/** IG-style pill: black capsule + arrow-in-circle. Optional magnetic hover. */
export function PillButton({
  href,
  variant = "solid",
  magnetic = false,
  fullWidth = false,
  children,
  className = "",
  ...rest
}: PillButtonProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 250, damping: 18 });
  const y = useSpring(my, { stiffness: 250, damping: 18 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (!magnetic || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.25);
    my.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const styles =
    variant === "solid"
      ? "bg-ink text-paper [--pill-bg:var(--color-ink)] hover:bg-ink/90"
      : "border-2 border-ink bg-paper text-ink [--pill-bg:var(--color-paper)] hover:bg-ink hover:text-paper hover:[--pill-bg:var(--color-ink)]";

  const inner = (
    <>
      <ArrowCircle />
      <span className={`font-sans text-sm font-semibold tracking-wide uppercase ${fullWidth ? "flex-1 pr-7 text-center" : "pr-2"}`}>
        {children}
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-5 transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
    fullWidth ? "w-full min-h-14" : ""
  } ${styles} ${className}`;

  return (
    <motion.div style={{ x, y }} onMouseMove={onMove} onMouseLeave={onLeave} className={fullWidth ? "block w-full" : "inline-block"}>
      {href ? (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      ) : (
        <button className={cls} {...rest}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
