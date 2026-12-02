"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZÑ0123456789";

type SplitFlapProps = {
  text: string;
  className?: string;
  /** Show each character in its own dark tile, like an airport board. */
  tiles?: boolean;
  /** ms between scramble frames */
  speed?: number;
  delay?: number;
  /** Tile colours — override on dark backgrounds. */
  tileClassName?: string;
};

/** Departure-board text: characters scramble then settle left-to-right when scrolled into view. */
export function SplitFlap({ text, className = "", tiles = false, speed = 35, delay = 0, tileClassName = "bg-ink text-paper" }: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const target = text.toUpperCase();
  const [shown, setShown] = useState(() => target.replace(/[^ ]/g, " "));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(target);
      return;
    }
    let frame = 0;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        frame++;
        const next = target
          .split("")
          .map((c, i) => {
            const settleAt = i * 1.6 + 6;
            if (c === " " || frame >= settleAt) return c;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        setShown(next);
        if (frame >= target.length * 1.6 + 6) clearInterval(timer);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [inView, reduce, target, speed, delay]);

  return (
    <span ref={ref} className={`font-mono ${className}`} aria-label={text}>
      {tiles ? (
        <span aria-hidden className="inline-flex flex-wrap gap-[2px]">
          {shown.split("").map((c, i) => (
            <span
              key={i}
              className={`relative inline-flex h-[1.5em] w-[1.05em] items-center justify-center rounded-[3px] ${tileClassName} after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-paper/20`}
            >
              {c === " " ? " " : c}
            </span>
          ))}
        </span>
      ) : (
        <span aria-hidden>{shown}</span>
      )}
    </span>
  );
}
