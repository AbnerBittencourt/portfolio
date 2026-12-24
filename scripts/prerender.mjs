import { readFile, rm, writeFile } from "node:fs/promises";

const placeholder = "<!--app-html-->";
const templatePath = new URL("../dist/index.html", import.meta.url);
const serverDir = new URL("../dist-server/", import.meta.url);

const template = await readFile(templatePath, "utf8");
if (!template.includes(placeholder)) {
  throw new Error(`${placeholder} not found in dist/index.html`);
}

const { render } = await import(new URL("entry-server.js", serverDir));
await writeFile(templatePath, template.replace(placeholder, render()));
await rm(serverDir, { recursive: true });
