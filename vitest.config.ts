import { defineConfig } from "vitest/config";

// Unit tests for the site's pure logic (src/lib, config, vercel.json);
// pages are checked in a browser.
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
