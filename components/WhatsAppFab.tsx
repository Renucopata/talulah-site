"use client";

import { motion, useReducedMotion } from "motion/react";
import { buildWaLink } from "@/lib/whatsapp";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.4h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5c0-5.18 4.22-9.4 9.42-9.4 2.51 0 4.87.98 6.64 2.76a9.34 9.34 0 0 1 2.75 6.65c0 5.18-4.22 9.4-9.4 9.4m8-17.42A11.27 11.27 0 0 0 12.04.7C5.82.7.76 5.76.76 11.98c0 1.99.52 3.93 1.5 5.64L.67 23.3l5.82-1.53a11.25 11.25 0 0 0 5.55 1.42h.01c6.22 0 11.28-5.06 11.28-11.28 0-3.01-1.17-5.85-3.3-7.98" />
    </svg>
  );
}

/** Floating WhatsApp contact — rendered once in the root layout, so it is on every page. */
export function WhatsAppFab() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={buildWaLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={reduce ? false : { scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.4 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="group fixed right-4 bottom-4 z-[70] sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none absolute inset-0 animate-ping-slow rounded-full bg-ink" aria-hidden />
      <span className="relative flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_10px_30px_-8px_rgb(10_10_10/0.6)] ring-2 ring-paper">
        <WhatsAppIcon className="size-7" />
      </span>
      <span className="pointer-events-none absolute top-1/2 right-[calc(100%+12px)] -translate-y-1/2 translate-x-2 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-paper uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        ¿Consultas? Escríbenos
      </span>
    </motion.a>
  );
}
