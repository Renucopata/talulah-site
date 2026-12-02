import type { Metadata } from "next";
import Link from "next/link";
import { LogoIcon, Wordmark } from "@/components/brand/Logo";
import { OpenBadge } from "@/components/landing/OpenBadge";
import { ReservationFlow } from "@/components/reservation/ReservationFlow";

export const metadata: Metadata = {
  title: "Reservar mesa — Talulah",
  description: "Reserva tu mesa en Talulah, La Paz. Elige día, hora y número de personas.",
};

/** Stand-alone reservation page — the Linktree destination. */
export default function ReservasPage() {
  return (
    <main className="bg-grid min-h-svh overflow-x-clip pb-40">
      <header className="mx-auto flex max-w-md items-center justify-between px-4 pt-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Talulah — inicio">
          <LogoIcon className="size-9" title="" />
          <Wordmark className="h-5 w-auto" title="" />
        </Link>
        <Link href="/#menu" className="rounded-full border-2 border-ink px-4 py-2 text-[12px] font-semibold uppercase">
          Ver menú
        </Link>
      </header>

      <div className="mx-auto max-w-md px-4">
        <div className="mt-7 mb-6">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Check-in online</p>
          <h1 className="mt-1 font-display text-[clamp(2.3rem,11vw,4.5rem)] leading-[0.9] uppercase">Reserva tu mesa</h1>
          <OpenBadge className="mt-3" />
        </div>
        <ReservationFlow />
      </div>
    </main>
  );
}
