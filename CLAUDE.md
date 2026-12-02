# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is
Frontend-only **demo** for Talulah, a travel-themed restaurant in La Paz, Bolivia (`@talulah_lp`). It has two pages:
- `/` is the restaurant landing page with the menu.
- `/reservas` is a stand-alone reservation page meant for their Linktree.

There is no backend. Availability, reservations and "sent" emails are mocked in `lib/availability.ts` and `lib/reservations.ts`. Those two files are the only seam where real Google Calendar or email integration will plug in later. Don't add production concerns (auth, env secrets, deploy config) unless asked.

The phased build plan lives at `~/.claude/plans/synthetic-painting-wolf-of-*.md`.

## Commands
- `npm run dev -- -p 3100` starts the dev server. Port 3000 is taken by another local project.
- `npm run build` / `npm run lint` / `npx tsc --noEmit`
- `node scripts/trace-logo.mjs` regenerates `public/brand/*.svg` from `brand-assets/logo1.jpg`. Afterwards, regenerate `lib/logo-paths.ts` (inline path data used by `components/brand/Logo.tsx`).

There is no test suite. Verify UI by screenshotting with the chrome-devtools MCP at 390px and 1280px widths. Animations triggered by `useInView` only fire after scrolling, so full-page screenshots show them blank.

## Stack
Next.js 15 App Router, React 19, TypeScript, Tailwind v4 (CSS-first config in `app/globals.css`), `motion/react`, Lenis, react-day-picker v10 (custom `DayButton`, locale from `react-day-picker/locale`), zod v4, react-hook-form + zod.

## Brand rules (from `brand-assets/`)
- **Strictly black (`ink` #0a0a0a) on white (`paper`).** No dark mode. The colorful menu images are content references only, never palette sources.
- Fonts are set with `next/font` in `app/layout.tsx`:
  - `font-display` = Anton (condensed headlines)
  - `font-sans` = Archivo
  - `font-mono` = JetBrains Mono (tickets, split-flap)
- Font tokens must stay under `@theme inline`. The next/font CSS variables live on `<body>`, so a plain `@theme` resolves them at `:root` and silently breaks.
- The visual language is travel: boarding passes, departure boards (`SplitFlap`), passport stamps (`Stamp`), barcodes, the diagonal "TALULAH —" tape (`Ticker`), grid-paper background (`.bg-grid`), and pill buttons with an arrow-in-circle (`PillButton`). Reuse the primitives in `components/brand/` rather than restyling ad hoc.
- UI copy is in Spanish. Prices are in Bs.

## Fixed requirements
- `WhatsAppFab` is mounted once in the root layout and must stay visible on every page. It links via `buildWaLink()` in `lib/whatsapp.ts` to `wa.me/59165999740` with the message "Hola! Tengo una consulta sobre...".
- Opening hours (for reservation slots and the "open now" badge):
  - Mon–Wed 12–15 and 18–22
  - Thu–Fri 12–15 and 18–23
  - Sat 12–23
  - Sun 12–21
- All motion must respect `prefers-reduced-motion`. A global CSS guard handles CSS animations; motion components check `useReducedMotion()`.
