"use client";

import Link from "next/link";
import { AnimatePresence, motion, type PanInfo, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MENU, type Section } from "@/lib/menu";
import { scrollToY } from "@/lib/smooth-scroll";
import { BoardingPass } from "./BoardingPass";
import { DepartureBoard } from "./DepartureBoard";
import { KidsTicket } from "./KidsTicket";
import { MenuLightbox } from "./MenuLightbox";
import { stagger } from "./motion";
import { PriceTable, TagList } from "./SimpleCards";
import { PostageGrid, StampGrid } from "./Stamps";

function renderSection(s: Section, gate: string, key: number) {
  switch (s.kind) {
    case "pass":
      return <BoardingPass key={key} section={s} gate={gate} />;
    case "board":
      return <DepartureBoard key={key} section={s} />;
    case "table":
      return <PriceTable key={key} section={s} />;
    case "list":
      return <TagList key={key} section={s} />;
    case "stamps":
      return <StampGrid key={key} section={s} />;
    case "postage":
      return <PostageGrid key={key} section={s} />;
    case "kids":
      return <KidsTicket key={key} section={s} />;
  }
}

const SWIPE_DISTANCE = 70;
const SWIPE_VELOCITY = 400;

export function MenuSection() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const tab = MENU[index];

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= MENU.length || next === index) return;
      setDir(next > index ? 1 : -1);
      setIndex(next);
      // If the user has scrolled into the menu, bring the start of the new tab back under the sticky bar.
      const anchor = anchorRef.current;
      if (anchor && anchor.getBoundingClientRect().top < 0) {
        scrollToY(window.scrollY + anchor.getBoundingClientRect().top, !reduce);
      }
    },
    [index, reduce]
  );

  // Keep the active chip centered in the horizontally-scrolling bar.
  useEffect(() => {
    const bar = chipsRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-tab="${tab.id}"]`);
    if (!bar || !chip) return;
    bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [tab.id, reduce]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(index + 1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(index - 1);
  };

  return (
    <section id="menu" className="relative scroll-mt-4" aria-labelledby="menu-title">
      <div className="mx-auto max-w-2xl px-4 pt-16 pb-6">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Tablero de información</p>
        <h2 id="menu-title" className="mt-2 font-display text-[clamp(3.5rem,18vw,7rem)] leading-[0.85] uppercase">
          Menú
        </h2>
        <p className="mt-3 max-w-sm text-[15px] text-ink/70">Elige tu destino. Desliza entre categorías o toca una puerta de embarque.</p>
      </div>

      <div ref={anchorRef} aria-hidden className="h-0" />

      {/* Sticky gate selector */}
      <div className="sticky top-0 z-30 border-y-2 border-ink bg-paper/90 backdrop-blur-md">
        <div
          ref={chipsRef}
          role="tablist"
          aria-label="Categorías del menú"
          className="no-scrollbar mx-auto flex max-w-2xl snap-x gap-1.5 overflow-x-auto px-4 py-2.5"
        >
          {MENU.map((t, i) => {
            const active = i === index;
            return (
              <button
                key={t.id}
                data-tab={t.id}
                role="tab"
                aria-selected={active}
                aria-controls="menu-panel"
                onClick={() => go(i)}
                className={`relative shrink-0 snap-center rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap uppercase transition-colors duration-300 ${
                  active ? "text-paper" : "text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-chip"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <span className={`font-mono text-[10px] ${active ? "text-paper/60" : "text-ink/40"}`}>{t.gate}</span>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel */}
      <div className="mx-auto max-w-2xl overflow-x-clip px-4 pt-5 pb-24">
        <div className="mb-5 flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-ink" />
            </span>
            Gate {tab.gate} · Abordando
          </span>
          <button
            onClick={() => setLightbox(tab.source)}
            className="flex items-center gap-1.5 rounded-full border border-ink px-3 py-1.5 tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
          >
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
            </svg>
            Ver original
          </button>
        </div>

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={tab.id}
            id="menu-panel"
            role="tabpanel"
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 48 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -48 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            drag={reduce ? false : "x"}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={onDragEnd}
            style={{ touchAction: "pan-y" }}
          >
            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-7">
              {tab.sections.map((s, i) => renderSection(s, tab.gate, i))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* prev / next — big thumb targets at the end of each tab */}
        <nav className="mt-10 grid grid-cols-2 gap-3" aria-label="Navegar categorías">
          <button
            onClick={() => go(index - 1)}
            aria-hidden={index === 0}
            tabIndex={index === 0 ? -1 : 0}
            className={`rounded-2xl border-2 border-ink p-3 text-left transition-colors hover:bg-ink hover:text-paper ${index === 0 ? "invisible" : ""}`}
          >
            <span className="block font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">← Anterior</span>
            <span className="font-display text-lg leading-tight uppercase">{MENU[index - 1]?.label}</span>
          </button>
          {index < MENU.length - 1 ? (
            <button
              onClick={() => go(index + 1)}
              className="rounded-2xl bg-ink p-3 text-right text-paper transition-opacity hover:opacity-90"
            >
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">Siguiente →</span>
              <span className="font-display text-lg leading-tight uppercase">{MENU[index + 1].label}</span>
            </button>
          ) : (
            <Link href="/reservas" className="rounded-2xl bg-ink p-3 text-right text-paper transition-opacity hover:opacity-90">
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">¿Listo para viajar? →</span>
              <span className="font-display text-lg leading-tight uppercase">Reservar mesa</span>
            </Link>
          )}
        </nav>
      </div>

      <MenuLightbox source={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
