"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { MAX_ONLINE_PARTY } from "@/lib/availability";
import { fmt } from "@/lib/hours";
import { createReservation, formatDateShort, type Reservation } from "@/lib/reservations";
import { Confirmation, Processing } from "./Confirmation";
import { FlightProgress } from "./FlightProgress";
import { CONTACT_FORM_ID, type ContactData, StepContact } from "./StepContact";
import { StepDateTime } from "./StepDateTime";
import { StepGuests } from "./StepGuests";

type Step = 0 | 1 | 2;

export function ReservationFlow() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>(0);
  const [dir, setDir] = useState(1);
  const [party, setParty] = useState(2);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<number>();
  const [waitlist, setWaitlist] = useState(false);
  const [contact, setContact] = useState<ContactData>();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Reservation>();

  const go = (next: Step) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const submit = async (data: ContactData) => {
    if (!date || time === undefined) return;
    setContact(data);
    setSubmitting(true);
    window.scrollTo({ top: 0 });
    const res = await createReservation({ party, date, time, waitlist, ...data });
    setResult(res);
    setSubmitting(false);
  };

  const reset = () => {
    setResult(undefined);
    setDate(undefined);
    setTime(undefined);
    setWaitlist(false);
    setStep(0);
    window.scrollTo({ top: 0 });
  };

  if (submitting) return <Processing />;
  if (result) return <Confirmation res={result} onNew={reset} />;

  const canContinue = step === 0 ? party <= MAX_ONLINE_PARTY : step === 1 ? !!date && time !== undefined : true;
  const primaryLabel = step < 2 ? "Continuar" : waitlist ? "Unirme a la lista de espera" : "Confirmar reserva";

  return (
    <>
      <FlightProgress step={step} />

      {/* live ticket stub summary */}
      <div className="mt-5 flex items-center justify-between gap-2 rounded-xl bg-ink px-4 py-2.5 font-mono text-[12px] tracking-wider text-paper uppercase">
        <span>PAX {party > MAX_ONLINE_PARTY ? `${MAX_ONLINE_PARTY}+` : party}</span>
        <span className="text-paper/40">·</span>
        <span className={date ? "" : "text-paper/40"}>{date ? formatDateShort(date) : "-- ---"}</span>
        <span className="text-paper/40">·</span>
        <span className={time !== undefined ? "" : "text-paper/40"}>{time !== undefined ? fmt(time) : "--:--"}</span>
        {waitlist && <span className="rounded-[3px] bg-paper px-1.5 py-0.5 text-[9px] font-bold text-ink">ESPERA</span>}
      </div>

      <div className="mt-8 overflow-x-clip">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            {step === 0 && (
              <StepGuests
                party={party}
                onChange={(n) => {
                  setParty(n);
                  setTime(undefined);
                  setWaitlist(false);
                }}
              />
            )}
            {step === 1 && (
              <StepDateTime
                party={party}
                date={date}
                time={time}
                onDate={(d) => {
                  setDate(d);
                  setTime(undefined);
                  setWaitlist(false);
                }}
                onTime={(t, full) => {
                  setTime(t);
                  setWaitlist(full);
                }}
              />
            )}
            {step === 2 && <StepContact defaultValues={contact} onSubmit={submit} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom action bar — leaves room on the right for the WhatsApp button on phones */}
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-ink bg-paper/90 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md">
        <div className="mx-auto flex max-w-md gap-2 pr-[84px] pl-4 sm:pr-4">
          {step > 0 && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => go((step - 1) as Step)}
              aria-label="Volver"
              className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-ink"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </motion.button>
          )}
          <motion.button
            type={step === 2 ? "submit" : "button"}
            form={step === 2 ? CONTACT_FORM_ID : undefined}
            onClick={step < 2 ? () => go((step + 1) as Step) : undefined}
            disabled={!canContinue}
            whileTap={canContinue ? { scale: 0.97 } : undefined}
            className="flex h-14 flex-1 items-center justify-center rounded-full bg-ink px-4 text-[13px] leading-tight font-semibold text-paper uppercase transition-opacity disabled:opacity-30"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={primaryLabel} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
                {primaryLabel}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </>
  );
}
