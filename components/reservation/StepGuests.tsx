"use client";

import { AnimatePresence, motion } from "motion/react";
import { MAX_ONLINE_PARTY } from "@/lib/availability";
import { buildWaLink } from "@/lib/whatsapp";

const buzz = () => {
  try {
    navigator.vibrate?.(8);
  } catch {}
};

export function StepGuests({ party, onChange }: { party: number; onChange: (n: number) => void }) {
  const big = party > MAX_ONLINE_PARTY;
  const set = (n: number) => {
    buzz();
    onChange(Math.max(1, Math.min(MAX_ONLINE_PARTY + 1, n)));
  };

  return (
    <div>
      <h2 className="font-display text-4xl leading-none uppercase">¿Cuántos viajan?</h2>
      <p className="mt-2 text-[15px] text-ink/70">Número de personas en la mesa.</p>

      <div className="mt-8 flex items-center justify-between gap-4 rounded-3xl border-2 border-ink p-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => set(party - 1)}
          disabled={party <= 1}
          aria-label="Menos personas"
          className="flex size-16 items-center justify-center rounded-2xl border-2 border-ink text-3xl font-bold disabled:opacity-25"
        >
          −
        </motion.button>
        <div className="relative flex h-24 flex-1 items-center justify-center overflow-hidden" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={party}
              initial={{ y: 40, opacity: 0, scale: 0.7 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -40, opacity: 0, scale: 0.7 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="font-display text-7xl leading-none"
            >
              {big ? `${MAX_ONLINE_PARTY}+` : party}
            </motion.span>
          </AnimatePresence>
          <span className="absolute bottom-0 font-mono text-[10px] tracking-[0.25em] text-ink/50 uppercase">
            {party === 1 ? "Pasajero" : "Pasajeros"}
          </span>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => set(party + 1)}
          disabled={big}
          aria-label="Más personas"
          className="flex size-16 items-center justify-center rounded-2xl bg-ink text-3xl font-bold text-paper disabled:opacity-25"
        >
          +
        </motion.button>
      </div>

      <div className="mt-4 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => set(n)}
            className={`h-12 rounded-xl border-2 font-display text-xl transition-colors ${
              n === party ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {big && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 rounded-2xl bg-ink p-5 text-paper">
              <p className="font-display text-2xl uppercase">Grupos de más de {MAX_ONLINE_PARTY}</p>
              <p className="mt-1 text-sm text-paper/75">Para grupos grandes armamos la mesa contigo. Escríbenos y lo coordinamos.</p>
              <a
                href={buildWaLink(`Hola! Tengo una consulta sobre una reserva para un grupo de más de ${MAX_ONLINE_PARTY} personas...`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-12 items-center justify-center rounded-full bg-paper font-semibold text-ink uppercase"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
