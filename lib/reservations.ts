// MOCK reservation service. Later: POST to an API route that inserts a Google Calendar event
// (events.insert) and sends the email (e.g. Resend). Nothing leaves the browser in this demo.

import { fmt } from "./hours";

export type ReservationRequest = {
  party: number;
  date: Date;
  time: number; // minutes from midnight, La Paz
  waitlist: boolean;
  name: string;
  email: string;
  phone: string; // 8 digits, without +591
  notes?: string;
};

export type Reservation = ReservationRequest & {
  code: string;
  seat: string;
  gate: string;
  status: "confirmada" | "lista-de-espera";
  createdAt: Date;
};

const DURATION_MIN = 90;

function randomCode(len: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function createReservation(req: ReservationRequest): Promise<Reservation> {
  await new Promise((r) => setTimeout(r, 1600)); // simulated network
  const res: Reservation = {
    ...req,
    code: `TLH-${randomCode(4)}`,
    seat: `${1 + Math.floor(Math.random() * 24)}${"ABCDEF"[Math.floor(Math.random() * 6)]}`,
    gate: "T-01",
    status: req.waitlist ? "lista-de-espera" : "confirmada",
    createdAt: new Date(),
  };
  await sendConfirmationEmail(res);
  return res;
}

/** Mock: in production this is server-side. */
export async function sendConfirmationEmail(res: Reservation) {
  if (process.env.NODE_ENV !== "production") console.info("[demo] email enviado a", res.email, res.code);
}

export function formatDateLong(d: Date) {
  return new Intl.DateTimeFormat("es-BO", { weekday: "long", day: "numeric", month: "long" }).format(d);
}

export function formatDateShort(d: Date) {
  return new Intl.DateTimeFormat("es-BO", { day: "2-digit", month: "short" }).format(d).replace(".", "").toUpperCase();
}

/** .ics file for "Añadir a mi calendario" — times converted from La Paz (UTC−4) to UTC. */
export function buildIcs(res: Reservation) {
  const start = new Date(Date.UTC(res.date.getFullYear(), res.date.getMonth(), res.date.getDate(), 0, res.time + 4 * 60));
  const end = new Date(start.getTime() + DURATION_MIN * 60_000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const title = res.status === "confirmada" ? `Reserva en Talulah (${res.party} pers.)` : `Lista de espera Talulah (${res.party} pers.)`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Talulah//Reservas//ES",
    "BEGIN:VEVENT",
    `UID:${res.code}@talulah`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:Código ${res.code} · ${fmt(res.time)} · ${res.party} personas`,
    "LOCATION:Talulah\\, La Paz\\, Bolivia",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(res: Reservation) {
  const blob = new Blob([buildIcs(res)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `talulah-${res.code}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
