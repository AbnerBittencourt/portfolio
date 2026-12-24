import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url);
const ARC_PATH = "M-29.28 -65.78 A72 72 0 0 1 29.28 -65.78";
const BG = "#151515";
const FG = "#ececea";
const MUTED = "#a3a3a0";
const ACCENT = "#f2b33d";

async function fontFace(family, file, weights, stretch) {
  const data = await readFile(new URL(`src/assets/fonts/${file}`, root));
  return `@font-face { font-family: "${family}"; font-weight: ${weights}; font-stretch: ${stretch}; src: url(data:font/woff2;base64,${data.toString("base64")}) format("woff2"); }`;
}

function ticks() {
  const lines = [];
  for (let degrees = 0; degrees < 360; degrees += 10) {
    const major = degrees % 90 === 0;
    const radians = (degrees * Math.PI) / 180;
    const inner = major ? 80 : 78;
    const point = (radius) =>
      `${(Math.sin(radians) * radius).toFixed(2)} ${(-Math.cos(radians) * radius).toFixed(2)}`;
    const [x1, y1] = point(inner).split(" ");
    const [x2, y2] = point(84).split(" ");
    lines.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${major ? MUTED : "#6f6f6b"}" stroke-width="1"/>`,
    );
  }
  return lines.join("");
}

function ring(size) {
  return `<svg width="${size}" height="${size}" viewBox="-100 -100 200 200" fill="none">
    <circle r="72" stroke="#6f6f6b" stroke-width="1.3"/>
    ${ticks()}
    <path d="${ARC_PATH}" stroke="${ACCENT}" stroke-width="4.6" stroke-linecap="round"/>
  </svg>`;
}

const ogHtml = async () => `<!doctype html><html><head><style>
  ${await fontFace("Bricolage Grotesque", "bricolage-grotesque/bricolage-grotesque-latin-standard-normal.woff2", "200 800", "75% 100%")}
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; display: flex; align-items: center; justify-content: space-between; padding: 0 110px 0 100px; background: ${BG}; color: ${FG}; font-family: "Bricolage Grotesque", sans-serif; }
  h1 { font-size: 100px; font-weight: 600; line-height: 0.98; letter-spacing: -0.028em; }
  p { margin-top: 36px; font-size: 40px; font-weight: 500; color: ${MUTED}; }
</style></head><body>
  <div><h1>Abner<br>Bittencourt<br>Rocha</h1><p>Full stack software engineer</p></div>
  ${ring(420)}
</body></html>`;

const appleHtml = `<!doctype html><html><body style="margin:0;width:180px;height:180px;background:${BG};display:grid;place-items:center">
  <svg width="180" height="180" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="21" stroke="${FG}" stroke-width="6"/>
    <path d="M21.9 10.6 A23 23 0 0 1 42.1 10.6" stroke="${ACCENT}" stroke-width="9" stroke-linecap="round"/>
  </svg></body></html>`;

const browser = await chromium.launch({ channel: "chrome" });

async function render(html, width, height, file) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await writeFile(new URL(`public/${file}`, root), await page.screenshot());
  await page.close();
}

await render(await ogHtml(), 1200, 630, "og-image.png");
await render(appleHtml, 180, 180, "apple-touch-icon.png");
await browser.close();
