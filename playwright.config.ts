import { defineConfig } from "@playwright/test";

const port = 47834;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL, channel: "chrome" },
  webServer: {
    command: "node e2e/server.mjs",
    url: baseURL,
    env: { PORT: String(port) },
  },
});
