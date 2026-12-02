"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import { DayPicker, type DayButtonProps } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { BOOKING_WINDOW_DAYS, dateKey, type DayStatus, getDayStatus, getSlots, laPazToday } from "@/lib/availability";
import { formatDateLong } from "@/lib/reservations";

function CalendarDay({ day, modifiers, className, ...props }: DayButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  const selected = modifiers.selected;
  const full = modifiers.full;
  const limited = modifiers.limited;
  const disabled = modifiers.disabled;

  return (
    <button
      ref={ref}
      {...props}
      className={`relative flex aspect-square w-full flex-col items-center justify-center rounded-xl text-[15px] font-semibold transition-colors ${
        selected
          ? "bg-ink text-paper"
          : disabled
            ? "text-ink/20"
            : full
              ? "text-ink/45 hover:bg-ink/5"
              : "hover:bg-ink/10"
      } ${modifiers.today && !selected ? "ring-2 ring-ink ring-inset" : ""} ${className ?? ""}`}
    >
      <span className={full && !selected ? "line-through decoration-2" : ""}>{day.date.getDate()}</span>
      {!disabled && (full || limited) && (
        <span
          aria-hidden
          className={`absolute bottom-1 font-mono text-[7px] leading-none tracking-wider ${selected ? "text-paper/80" : "text-ink/60"}`}
        >
          {full ? "LLENO" : "●"}
        </span>
      )}
    </button>
  );
}

type Props = {
  party: number;
  date?: Date;
  time?: number;
  onDate: (d?: Date) => void;
  onTime: (t: number, full: boolean) => void;
};

export function StepDateTime({ party, date, time, onDate, onTime }: Props) {
  const today = useMemo(() => laPazToday(), []);
  const last = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + BOOKING_WINDOW_DAYS);
    return d;
  }, [today]);

  // memoised per party size; the calendar asks for many days
  const statusCache = useMemo(() => new Map<string, DayStatus>(), [party]); // eslint-disable-line react-hooks/exhaustive-deps
  const status = (d: Date) => {
    const k = dateKey(d);
    let s = statusCache.get(k);
    if (!s) statusCache.set(k, (s = getDayStatus(d, party)));
    return s;
  };

  const slots = useMemo(() => (date ? getSlots(date, party) : []), [date, party]);
  const lunch = slots.filter((s) => s.time < 16 * 60);
  const dinner = slots.filter((s) => s.time >= 16 * 60);
  const selectedSlot = slots.find((s) => s.time === time);
  const dayFull = date ? status(date) === "full" : false;

  const slotsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (date) slotsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [date]);

  return (
    <div>
      <h2 className="font-display text-4xl leading-none uppercase">¿Cuándo despegamos?</h2>
      <p className="mt-2 text-[15px] text-ink/70">Elige un día y una hora. Si está lleno, puedes entrar a la lista de espera.</p>

      <div className="mt-6 rounded-3xl border-2 border-ink p-3 pt-4">
        <DayPicker
          mode="single"
          locale={es}
          selected={date}
          onSelect={onDate}
          startMonth={today}
          endMonth={last}
          disabled={(d) => status(d) === "unavailable"}
          modifiers={{ full: (d) => status(d) === "full", limited: (d) => status(d) === "limited" }}
          showOutsideDays={false}
          components={{ DayButton: CalendarDay }}
          classNames={{
            root: "relative",
            months: "relative",
            month_caption: "flex h-10 items-center px-2",
            caption_label: "font-display text-2xl uppercase",
            nav: "absolute top-0 right-0 z-10 flex gap-1.5",
            button_previous: "flex size-10 items-center justify-center rounded-full border-2 border-ink disabled:opacity-20",
            button_next: "flex size-10 items-center justify-center rounded-full bg-ink text-paper disabled:opacity-20",
            chevron: "size-4 fill-current",
            month_grid: "mt-3 w-full border-collapse",
            weekday: "pb-2 font-mono text-[10px] font-normal tracking-widest text-ink/50 uppercase",
            day: "p-0.5 text-center",
          }}
        />
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-ink/15 px-1 pt-3 font-mono text-[10px] tracking-wider text-ink/60 uppercase">
          <li>
            <span className="mr-1 font-sans text-xs font-bold text-ink">12</span> Disponible
          </li>
          <li>● Pocas mesas</li>
          <li>
            <span className="mr-1 font-sans text-xs font-bold line-through">12</span> Lleno · lista de espera
          </li>
        </ul>
      </div>

      <div ref={slotsRef} className="scroll-mt-4">
        <AnimatePresence mode="wait">
          {date && (
            <motion.div
              key={dateKey(date)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              <p className="font-mono text-[11px] tracking-[0.25em] text-ink/60 uppercase">Horarios · {formatDateLong(date)}</p>

              {dayFull && (
                <div className="mt-3 rounded-2xl bg-ink p-4 text-paper">
                  <p className="font-display text-xl uppercase">Día completo</p>
                  <p className="text-sm text-paper/75">Todas las mesas están reservadas. Elige una hora y te anotamos en la lista de espera.</p>
                </div>
              )}

              {[
                ["Almuerzo", lunch],
                ["Cena", dinner],
              ].map(([label, list]) =>
                (list as typeof slots).length ? (
                  <div key={label as string} className="mt-5">
                    <h3 className="mb-2 font-display text-lg uppercase">{label as string}</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {(list as typeof slots).map((s, i) => {
                        const active = s.time === time;
                        return (
                          <motion.button
                            key={s.time}
                            type="button"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.025 }}
                            whileTap={{ scale: 0.94 }}
                            onClick={() => onTime(s.time, s.full)}
                            aria-pressed={active}
                            aria-label={`${s.label}${s.full ? ", lleno, lista de espera" : ""}`}
                            className={`relative flex h-14 flex-col items-center justify-center rounded-xl border-2 font-mono text-[15px] font-bold transition-colors ${
                              active
                                ? "border-ink bg-ink text-paper"
                                : s.full
                                  ? "border-dashed border-ink/35 text-ink/50"
                                  : "border-ink hover:bg-ink/5"
                            }`}
                          >
                            {s.label}
                            {s.full && (
                              <span className={`text-[8px] font-normal tracking-wider uppercase ${active ? "text-paper/80" : ""}`}>
                                Lista de espera
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ) : null
              )}

              {slots.length === 0 && <p className="mt-4 text-sm text-ink/60">No quedan horarios para hoy. Prueba otro día.</p>}

              <AnimatePresence>
                {selectedSlot?.full && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 flex gap-3 rounded-2xl border-2 border-dashed border-ink p-4">
                      <span className="font-display text-3xl leading-none">!</span>
                      <p className="text-sm">
                        <strong className="font-semibold">Este horario está lleno.</strong> Te sumamos a la lista de espera y te avisamos por
                        correo y WhatsApp si se libera una mesa.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
