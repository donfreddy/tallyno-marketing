import { describe, expect, it } from "vitest";
import { missingAnalyticsKey, publicPath } from "../src/lib/analytics";

describe("publicPath", () => {
  it("never sends an invite token", () => {
    expect(publicPath("/join/3f2b9c1e-7a44-4b0e/")).toBe("/join/");
    expect(publicPath("/en/join/3f2b9c1e-7a44-4b0e")).toBe("/en/join/");
  });

  it("keeps every other path", () => {
    expect(publicPath("/")).toBe("/");
    expect(publicPath("/telecharger/")).toBe("/telecharger/");
    expect(publicPath("/join/")).toBe("/join/");
  });
});

describe("missingAnalyticsKey", () => {
  it("stops a production build without the key", () => {
    expect(missingAnalyticsKey({ vercelEnv: "production" })).toMatch(/PUBLIC_POSTHOG_KEY/);
    expect(missingAnalyticsKey({ vercelEnv: "production", key: "  " })).not.toBeNull();
  });

  it("lets a production build with the key, a preview or a local build go", () => {
    expect(missingAnalyticsKey({ vercelEnv: "production", key: "phc_x" })).toBeNull();
    expect(missingAnalyticsKey({ vercelEnv: "preview" })).toBeNull();
    expect(missingAnalyticsKey({})).toBeNull();
  });
});
