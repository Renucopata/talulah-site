// One-time: trace brand-assets/logo1.jpg into black SVG paths (wordmark + fork icon).
import sharp from "sharp";
import potrace from "potrace";
import { writeFileSync, mkdirSync } from "node:fs";

const SRC = "brand-assets/logo1.jpg";
const regions = {
  wordmark: { left: 260, top: 680, width: 1530, height: 480 },
  icon: { left: 790, top: 1210, width: 470, height: 470 },
};

mkdirSync("public/brand", { recursive: true });
for (const [name, r] of Object.entries(regions)) {
  // Inside the badge the artwork is white on black: negate so shapes become black on white.
  const buf = await sharp(SRC).extract(r).negate().threshold(128).png().toBuffer();
  const svg = await new Promise((res, rej) =>
    potrace.trace(buf, { threshold: 128, turdSize: 20, optTolerance: 0.4, color: "#0a0a0a" }, (e, s) => (e ? rej(e) : res(s)))
  );
  writeFileSync(`public/brand/${name}.svg`, svg);
  console.log(name, svg.length);
}
