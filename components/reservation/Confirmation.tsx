"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Barcode } from "@/components/brand/Barcode";
import { LogoIcon } from "@/components/brand/Logo";
import { Stamp } from "@/components/brand/Stamp";
import { TravelIcon } from "@/components/brand/TravelIcon";
import { fmt } from "@/lib/hours";
import { downloadIcs, formatDateLong, formatDateShort, type Reservation } from "@/lib/reservations";
import { buildWaLink } from "@/lib/whatsapp";

/** Loading state while the (mock) booking is processed. */
export function Processing() {
  return (
    <div className="flex min-h-[55svh] flex-col items-center justify-center text-center" role="status" aria-live="polite">
      <div className="relative h-10 w-56">
        <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-ink/30" />
        <motion.div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 bg-paper px-1"
          initial={{ left: "0%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.1 }}
        >
          <TravelIcon kind="plane" className="size-7 rotate-45" />
        </motion.div>
      </div>
      <p className="mt-6 font-display text-3xl uppercase">Procesando embarque…</p>
      <p className="mt-1 font-mono text-[11px] tracking-[0.25em] text-ink/50 uppercase">Verificando disponibilidad</p>
    </div>
  );
}

function EmailPreview({ res }: { res: Reservation }) {
  const [open, setOpen] = useState(false);
  const confirmed = res.status === "confirmada";
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </span>
          <span>
            <span className="block text-sm font-semibold">Correo enviado</span>
            <span className="block text-[13px] break-all text-ink/60">{res.email}</span>
          </span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="font-mono text-lg" aria-hidden>
          ↓
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="border-t-2 border-ink bg-bone p-4 text-[13px]">
              <dl className="space-y-1 text-ink/70">
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-semibold text-ink">De:</dt>
                  <dd>Talulah Reservas</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-semibold text-ink">Para:</dt>
                  <dd className="break-all">{res.email}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-semibold text-ink">Asunto:</dt>
                  <dd>
                    {confirmed ? "Tu reserva está confirmada" : "Estás en la lista de espera"} · {res.code}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 rounded-xl bg-paper p-4 shadow-sm">
                <LogoIcon className="size-8" />
                <p className="mt-3 font-semibold">¡Hola {res.name.split(" ")[0]}!</p>
                <p className="mt-2 leading-relaxed text-ink/80">
                  {confirmed
                    ? `Tu mesa para ${res.party} ${res.party === 1 ? "persona" : "personas"} está confirmada para el ${formatDateLong(res.date)} a las ${fmt(res.time)}.`
                    : `Te sumamos a la lista de espera para el ${formatDateLong(res.date)} a las ${fmt(res.time)} (${res.party} ${res.party === 1 ? "persona" : "personas"}). Si se libera una mesa te escribimos al +591 ${res.phone}.`}
                </p>
                <p className="mt-2 leading-relaxed text-ink/80">
                  Código de embarque: <strong className="font-mono">{res.code}</strong>
                </p>
                <p className="mt-4 text-ink/60">¡Buen viaje! — Equipo Talulah</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Confirmation({ res, onNew }: { res: Reservation; onNew: () => void }) {
  const reduce = useReducedMotion();
  const confirmed = res.status === "confirmada";
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setToast(true), reduce ? 0 : 1900);
    const hide = setTimeout(() => setToast(false), reduce ? 5000 : 6900);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [reduce]);

  const fields: [string, string][] = [
    ["Pasajero", res.name],
    ["Fecha", formatDateShort(res.date)],
    ["Hora", fmt(res.time)],
    ["Pax", String(res.party)],
    ["Gate", res.gate],
    ["Asiento", res.seat],
  ];

  return (
    <div>
      {/* toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="fixed inset-x-4 top-4 z-[75] mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-ink p-4 text-paper shadow-xl"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper text-ink">✓</span>
            <span className="min-w-0 text-sm">
              Te enviamos un correo a
              <strong className="block truncate">{res.email}</strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <h2 className="text-center font-display text-4xl leading-none uppercase">{confirmed ? "¡Listo para despegar!" : "Estás en lista de espera"}</h2>
      <p className="mx-auto mt-2 max-w-xs text-center text-[15px] text-ink/70">
        {confirmed
          ? "Tu mesa está reservada. Guarda tu pase de abordar."
          : "Te avisaremos por correo y WhatsApp si se libera una mesa."}
      </p>

      {/* printer slot + ticket */}
      <div className="relative mt-8">
        <div className="relative z-10 mx-auto h-4 w-[92%] rounded-full bg-ink shadow-[0_6px_10px_-4px_rgb(10_10_10/0.6)]" aria-hidden />
        <div className="-mt-2 overflow-hidden px-[6%] pb-4">
          <motion.article
            initial={reduce ? false : { y: "-102%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.3, ease: [0.45, 0, 0.2, 1], delay: 0.15 }}
            className="relative rounded-b-2xl border-2 border-t-0 border-ink bg-paper pt-2 shadow-[4px_4px_0_0_var(--color-ink)]"
          >
            <div className="flex items-center justify-between bg-ink px-4 py-3 text-paper">
              <span className="font-display text-3xl leading-none">LPZ</span>
              <span className="flex flex-col items-center font-mono text-[9px] tracking-[0.25em] text-paper/60 uppercase">
                <TravelIcon kind="plane" className="mb-0.5 size-5 rotate-45 text-paper" />
                Boarding pass
              </span>
              <span className="font-display text-3xl leading-none">TLH</span>
            </div>

            <dl className="grid grid-cols-3 gap-x-3 gap-y-3 p-4">
              {fields.map(([k, v]) => (
                <div key={k} className={k === "Pasajero" ? "col-span-3" : ""}>
                  <dt className="font-mono text-[9px] tracking-[0.25em] text-ink/50 uppercase">{k}</dt>
                  <dd className="truncate font-display text-xl leading-tight uppercase">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="relative">
              <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
              <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
              <div className="mx-4 border-t-2 border-dashed border-ink/40" />
            </div>

            <div className="flex items-end justify-between gap-3 p-4">
              <div>
                <p className="font-mono text-[9px] tracking-[0.25em] text-ink/50 uppercase">Código</p>
                <p className="font-display text-2xl">{res.code}</p>
              </div>
              <Barcode value={res.code.replace("-", "")} showValue={false} className="w-32" />
            </div>

            {/* sits in the empty third column of the Gate / Asiento row */}
            <div className="pointer-events-none absolute top-[11.5rem] right-1">
              <Stamp immediate rotate={confirmed ? -7 : 8} delay={reduce ? 0 : 1.55} className="bg-paper/60 text-ink">
                <span className="text-xl leading-none">{confirmed ? "Confirmado" : "En espera"}</span>
                <span className="mt-1 font-mono text-[7px] tracking-widest">TALULAH · LPZ</span>
              </Stamp>
            </div>
          </motion.article>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduce ? 0 : 1.9 }}
        className="mt-6 space-y-3"
      >
        <EmailPreview res={res} />

        <button
          type="button"
          onClick={() => downloadIcs(res)}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink font-semibold text-paper uppercase"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
          </svg>
          Añadir a mi calendario
        </button>
        <a
          href={buildWaLink(`Hola! Tengo una consulta sobre mi reserva ${res.code}...`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-full items-center justify-center rounded-full border-2 border-ink font-semibold uppercase"
        >
          Consultar por WhatsApp
        </a>
        <div className="flex justify-between pt-2 text-sm font-semibold">
          <button type="button" onClick={onNew} className="underline decoration-2 underline-offset-4">
            Hacer otra reserva
          </button>
          <Link href="/" className="underline decoration-2 underline-offset-4">
            Ver el menú
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
