import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@content": fileURLToPath(new URL("./.velite", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@site": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: { include: ["tests/unit/**/*.test.ts"] },
});
