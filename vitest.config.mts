import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "./coverage",
      // Pure logic/data modules are measured here; TSX pages and components
      // are exercised by the Playwright E2E suite in tests/e2e.
      include: [
        "src/lib/**/*.ts",
        "src/data/**/*.ts",
        "src/app/sitemap.ts",
        "src/app/robots.ts",
      ],
    },
  },
});
