import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: { __BUILD_MONTH__: JSON.stringify(new Date().toISOString().slice(0, 7)) },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
  publicDir: isSsrBuild ? false : "public",
  test: {
    include: ["src/**/*.test.ts"],
  },
}));
