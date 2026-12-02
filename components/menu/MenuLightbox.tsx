"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { getLenis } from "@/lib/smooth-scroll";

/** Full-screen view of the original (colour) menu page. Scrolls vertically; pinch-zoom works natively. */
export function MenuLightbox({ source, onClose }: { source: number | null; onClose: () => void }) {
  useEffect(() => {
    if (source === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [source, onClose]);

  return (
    <AnimatePresence>
      {source !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menú original"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ink/95"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="fixed top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-paper text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <motion.div
            initial={{ y: 40, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="mx-auto max-w-xl px-3 pt-16 pb-10"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={`/menu/menu${source}.jpg`}
              alt="Menú original de Talulah"
              width={1185}
              height={1600}
              sizes="(max-width: 640px) 100vw, 576px"
              className="h-auto w-full rounded-lg"
              priority
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
