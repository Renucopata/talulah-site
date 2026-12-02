// Opening hours from the IG "Horarios" story. All times are La Paz local time (UTC−4, no DST).

export type Range = { open: number; close: number }; // minutes from midnight

const h = (hh: number, mm = 0) => hh * 60 + mm;

/** Index 0 = Sunday … 6 = Saturday (Date#getDay order). */
export const SCHEDULE: Range[][] = [
  [{ open: h(12), close: h(21) }], // Domingo
  [{ open: h(12), close: h(15) }, { open: h(18), close: h(22) }], // Lunes
  [{ open: h(12), close: h(15) }, { open: h(18), close: h(22) }], // Martes
  [{ open: h(12), close: h(15) }, { open: h(18), close: h(22) }], // Miércoles
  [{ open: h(12), close: h(15) }, { open: h(18), close: h(23) }], // Jueves
  [{ open: h(12), close: h(15) }, { open: h(18), close: h(23) }], // Viernes
  [{ open: h(12), close: h(23) }], // Sábado
];

export const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

/** Grouped rows for display, Monday first, as on the IG story. */
export const HOURS_DISPLAY: { label: string; days: number[]; ranges: Range[] }[] = [
  { label: "Lunes a Miércoles", days: [1, 2, 3], ranges: SCHEDULE[1] },
  { label: "Jueves a Viernes", days: [4, 5], ranges: SCHEDULE[4] },
  { label: "Sábado", days: [6], ranges: SCHEDULE[6] },
  { label: "Domingo", days: [0], ranges: SCHEDULE[0] },
];

export const LA_PAZ_OFFSET_MIN = -4 * 60;

export function fmt(min: number) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

/** Current weekday + minutes in La Paz, regardless of the visitor's device time zone. */
export function laPazNow(now = new Date()) {
  const local = new Date(now.getTime() + LA_PAZ_OFFSET_MIN * 60_000);
  return { day: local.getUTCDay(), minutes: local.getUTCHours() * 60 + local.getUTCMinutes() };
}

export type OpenStatus =
  | { open: true; closesAt: number }
  | { open: false; opensAt: number | null; opensDay: number | null };

export function openStatus(now = new Date()): OpenStatus {
  const { day, minutes } = laPazNow(now);
  const current = SCHEDULE[day].find((r) => minutes >= r.open && minutes < r.close);
  if (current) return { open: true, closesAt: current.close };

  const laterToday = SCHEDULE[day].find((r) => r.open > minutes);
  if (laterToday) return { open: false, opensAt: laterToday.open, opensDay: day };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (SCHEDULE[d].length) return { open: false, opensAt: SCHEDULE[d][0].open, opensDay: d };
  }
  return { open: false, opensAt: null, opensDay: null };
}

/**
 * Bookable start times for a weekday: every 30 min, last seating 1 h before each closing.
 * Used by the reservation flow.
 */
export function slotsForDay(day: number, stepMin = 30, lastSeatingBeforeCloseMin = 60): number[] {
  return SCHEDULE[day].flatMap((r) => {
    const out: number[] = [];
    for (let t = r.open; t <= r.close - lastSeatingBeforeCloseMin; t += stepMin) out.push(t);
    return out;
  });
}
