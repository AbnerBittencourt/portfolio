import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 47834);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

function parseRules(text) {
  const rules = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    if (/^\s/.test(line)) rules[rules.length - 1].lines.push(line.trim());
    else rules.push({ pattern: line.trim(), lines: [] });
  }
  return rules.map(({ pattern, lines }) => ({
    matches: new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`),
    lines,
  }));
}

function headersFor(path, rules) {
  const headers = new Map();
  for (const rule of rules) {
    if (!rule.matches.test(path)) continue;
    for (const line of rule.lines) {
      if (line.startsWith("! ")) {
        headers.delete(line.slice(2).trim().toLowerCase());
        continue;
      }
      const at = line.indexOf(":");
      const name = line.slice(0, at).trim().toLowerCase();
      const value = line.slice(at + 1).trim();
      headers.set(name, headers.has(name) ? `${headers.get(name)}, ${value}` : value);
    }
  }
  return headers;
}

async function find(path) {
  const clean = normalize(decodeURIComponent(path)).replace(/^(\.\.[/\\])+/, "");
  const target = clean.endsWith("/") ? `${clean}index.html` : clean;
  try {
    return { file: target, body: await readFile(join(dist, target)), status: 200 };
  } catch {
    return { file: "/404.html", body: await readFile(join(dist, "404.html")), status: 404 };
  }
}

const rules = parseRules(await readFile(join(dist, "_headers"), "utf8"));

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const { file, body, status } = await find(pathname);
  const headers = headersFor(pathname, rules);
  if (!headers.has("cache-control")) headers.set("cache-control", "public, max-age=0, must-revalidate");
  headers.set("content-type", types[extname(file)] ?? "application/octet-stream");
  response.writeHead(status, Object.fromEntries(headers));
  response.end(body);
}).listen(port, "127.0.0.1");
