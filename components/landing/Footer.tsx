import { LogoIcon, Wordmark } from "@/components/brand/Logo";
import { Ticker } from "@/components/brand/Ticker";
import { fmt, HOURS_DISPLAY } from "@/lib/hours";
import { buildWaLink } from "@/lib/whatsapp";

const INSTAGRAM = "https://www.instagram.com/talulah_lp/";

export function Footer() {
  return (
    <footer id="contacto" className="relative overflow-x-clip bg-ink text-paper">
      <div className="py-4">
        <Ticker inverted angle={0} duration={50} className="border-paper/30" />
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-10 pb-28 sm:px-8">
        <Wordmark className="h-auto w-full text-paper" />

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="font-mono text-[10px] tracking-[0.3em] text-paper/50 uppercase">Horarios</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {HOURS_DISPLAY.map((r) => (
                <li key={r.label}>
                  <span className="block font-semibold">{r.label}</span>
                  <span className="text-paper/70">{r.ranges.map((x) => `${fmt(x.open)}–${fmt(x.close)}`).join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] tracking-[0.3em] text-paper/50 uppercase">Contacto</h3>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <a href={buildWaLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                  WhatsApp · +591 6599 9740
                </a>
              </li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                  Instagram · @talulah_lp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] tracking-[0.3em] text-paper/50 uppercase">Dirección</h3>
            <p className="mt-3 text-sm text-paper/70">
              La Paz, Bolivia
              <br />
              <span className="italic">Dirección por confirmar</span>
            </p>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
          <span>© {new Date().getFullYear()} Talulah</span>
          <LogoIcon className="size-8 text-paper" />
        </div>
      </div>
    </footer>
  );
}
