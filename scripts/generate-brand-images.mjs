import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const root = new URL("../", import.meta.url);
const text = (path) => readFile(new URL(path, root), "utf8");

const server = await createServer({
  root: root.pathname,
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});
const { DialRing } = await server.ssrLoadModule("/src/components/DialRing.tsx");
const content = await server.ssrLoadModule("/src/content.ts");
await server.close();

const tokens = await text("src/styles/tokens.css");
const dialStyles = await text("src/styles/dial.css");
const favicon = await readFile(new URL("public/favicon.svg", root));
const font = await readFile(
  new URL("src/assets/fonts/bricolage-grotesque/bricolage-grotesque-latin-standard-normal.woff2", root),
);

const fontFace = `@font-face { font-family: "Bricolage Grotesque"; font-weight: 200 800; font-stretch: 75% 100%; src: url(data:font/woff2;base64,${font.toString("base64")}) format("woff2"); }`;
const ring = renderToStaticMarkup(createElement(DialRing));
const { name } = content.opening;
const role = content.opening.statement.split(". ")[0];

const ogHtml = `<!doctype html><html><head><style>
  ${fontFace}
  ${tokens}
  ${dialStyles}
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; display: flex; align-items: center; justify-content: space-between; padding: 0 110px 0 100px; background: var(--bg); color: var(--fg); font-family: "Bricolage Grotesque", sans-serif; }
  h1 { font-size: 100px; font-weight: 600; line-height: 0.98; letter-spacing: -0.028em; max-width: 7ch; }
  p { margin-top: 36px; font-size: 40px; font-weight: 500; color: var(--muted); }
  .ring { position: relative; width: 420px; height: 420px; }
  .ring .dial-orbit { stroke: var(--muted); stroke-width: 2px; }
  .ring .dial-tick { stroke-width: 1.5px; }
  .ring .dial-arc { stroke-width: 9px; }
</style></head><body>
  <div><h1>${name.replace(/ /g, "<br>")}</h1><p>${role}</p></div>
  <div class="ring">${ring}</div>
</body></html>`;

const appleHtml = `<!doctype html><html><head><style>
  ${tokens}
  * { margin: 0; }
  body { width: 180px; height: 180px; display: grid; place-items: center; background: var(--accent-fill); }
</style></head><body><img src="data:image/svg+xml;base64,${favicon.toString("base64")}" width="180" height="180" alt=""></body></html>`;

const browser = await chromium.launch({ channel: "chrome" });

async function render(html, width, height, file) {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme: "dark" });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await writeFile(new URL(`public/${file}`, root), await page.screenshot());
  await page.close();
}

await render(ogHtml, 1200, 630, "og-image.png");
await render(appleHtml, 180, 180, "apple-touch-icon.png");
await browser.close();
