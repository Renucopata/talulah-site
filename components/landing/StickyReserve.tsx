"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowCircle } from "@/components/brand/PillButton";

/**
 * Floating "Reservar" pill (bottom-left, mirroring the WhatsApp button).
 * Visible once the hero is scrolled away; hidden while the reservation banner or footer is on screen.
 */
export function StickyReserve() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ids = ["inicio", "reservar", "contacto"];
    const onScreen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => onScreen.set(e.target.id, e.isIntersecting));
        setVisible(!ids.some((id) => onScreen.get(id)));
      },
      { threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="fixed bottom-4 left-4 z-[65] sm:bottom-6 sm:left-6"
        >
          <Link
            href="/reservas"
            className="group flex h-14 items-center gap-3 rounded-full bg-ink py-2 pr-5 pl-2 text-paper shadow-[0_10px_30px_-8px_rgb(10_10_10/0.6)] ring-2 ring-paper [--pill-bg:var(--color-ink)]"
          >
            <ArrowCircle className="size-10" />
            <span className="text-sm font-semibold tracking-wide uppercase">Reservar</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
