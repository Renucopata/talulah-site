"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Barcode } from "@/components/brand/Barcode";
import { LogoIcon } from "@/components/brand/Logo";
import { PillButton } from "@/components/brand/PillButton";
import { buildWaLink } from "@/lib/whatsapp";

const FIELDS = [
  ["Pasajero", "Tú"],
  ["Destino", "Talulah"],
  ["Clase", "Hambre"],
  ["Asiento", "El mejor"],
];

/** Vertical boarding pass that straightens up as it scrolls into view. */
export function ReserveCta() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.6"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -7, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, 0]);

  return (
    <section id="reservar" className="bg-paper px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-md">
        <p className="text-center font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Reservas</p>
        <h2 className="mt-2 text-center font-display text-[clamp(2.6rem,13vw,4.5rem)] leading-[0.9] uppercase">Tu mesa te espera</h2>

        <motion.div ref={ref} style={{ rotate, y }} className="mt-10 overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-[6px_6px_0_0_var(--color-ink)]">
          <div className="bg-ink p-5 text-paper">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.3em] text-paper/60 uppercase">Boarding pass</span>
              <LogoIcon className="size-7" />
            </div>
            <div className="mt-4 flex items-center justify-between font-display text-5xl leading-none">
              <span>LPZ</span>
              <svg viewBox="0 0 24 24" className="size-7 rotate-90" fill="currentColor" aria-hidden>
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
              </svg>
              <span>TLH</span>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 p-5">
            {FIELDS.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[10px] tracking-[0.25em] text-ink/50 uppercase">{k}</dt>
                <dd className="font-display text-xl uppercase">{v}</dd>
              </div>
            ))}
          </dl>

          {/* tear line with notches */}
          <div className="relative">
            <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
            <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
            <div className="mx-5 border-t-2 border-dashed border-ink/40" />
          </div>

          <div className="space-y-4 p-5">
            <PillButton href="/reservas" magnetic fullWidth>
              Reservar mesa
            </PillButton>
            <a
              href={buildWaLink("Hola! Tengo una consulta sobre una reserva...")}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm font-semibold underline decoration-2 underline-offset-4"
            >
              o escríbenos por WhatsApp
            </a>
            <Barcode value="TLH0001LPZ" className="mx-auto w-48 pt-2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
