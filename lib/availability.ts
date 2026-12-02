// MOCK availability service — the only place to swap for Google Calendar (freebusy / events.list) later.
// Results are deterministic per date so the demo always shows the same full / available pattern.

import { fmt, laPazNow, slotsForDay } from "./hours";

export type DayStatus = "available" | "limited" | "full" | "unavailable";
export type Slot = { time: number; label: string; full: boolean };

export const BOOKING_WINDOW_DAYS = 60;
export const MAX_ONLINE_PARTY = 10;
/** Same-day bookings need this much notice (minutes). */
const MIN_NOTICE_MIN = 60;

/** "Today" as a local calendar date (midnight), using La Paz time. */
export function laPazToday(): Date {
  const local = new Date(Date.now() - 4 * 3600_000);
  return new Date(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
}

export function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function rng(seed: string) {
  // FNV-1a hash of the seed, then mulberry32 — similar seeds (consecutive dates) give unrelated sequences.
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next();
  next();
  return next;
}

function baseDayStatus(d: Date): Exclude<DayStatus, "unavailable"> {
  const r = rng(dateKey(d))();
  const weekend = d.getDay() === 5 || d.getDay() === 6;
  if (r < (weekend ? 0.35 : 0.12)) return "full";
  if (r < (weekend ? 0.7 : 0.35)) return "limited";
  return "available";
}

export function getSlots(d: Date, party: number): Slot[] {
  const status = baseDayStatus(d);
  const next = rng(dateKey(d) + ":slots");
  const isToday = dateKey(d) === dateKey(laPazToday());
  const nowMin = laPazNow().minutes;
  const fullChance = status === "full" ? 1 : status === "limited" ? 0.55 : 0.18;
  const bigTablePenalty = party >= 7 ? 0.2 : party >= 5 ? 0.08 : 0;

  return slotsForDay(d.getDay())
    .filter((t) => !isToday || t >= nowMin + MIN_NOTICE_MIN)
    .map((t) => ({ time: t, label: fmt(t), full: next() < fullChance + bigTablePenalty }));
}

export function getDayStatus(d: Date, party: number): DayStatus {
  const today = laPazToday();
  const last = new Date(today);
  last.setDate(today.getDate() + BOOKING_WINDOW_DAYS);
  if (d < today || d > last) return "unavailable";
  const slots = getSlots(d, party);
  if (slots.length === 0) return "unavailable";
  const open = slots.filter((s) => !s.full).length;
  if (open === 0) return "full";
  return open / slots.length < 0.5 ? "limited" : "available";
}
