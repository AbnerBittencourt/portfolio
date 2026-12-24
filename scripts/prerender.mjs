import { readFile, rm, writeFile } from "node:fs/promises";

const placeholder = "<!--app-html-->";
const distDir = new URL("../dist/", import.meta.url);
const serverDir = new URL("../dist-server/", import.meta.url);
const pages = [
  { file: "index.html", render: "render" },
  { file: "404.html", render: "renderNotFound" },
];

const server = await import(new URL("entry-server.js", serverDir));

for (const page of pages) {
  const path = new URL(page.file, distDir);
  const template = await readFile(path, "utf8");
  if (!template.includes(placeholder)) {
    throw new Error(`${placeholder} not found in dist/${page.file}`);
  }
  await writeFile(path, template.replace(placeholder, server[page.render]()));
}

await rm(serverDir, { recursive: true });
