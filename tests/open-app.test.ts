import { describe, expect, it } from "vitest";
import { ANDROID_PACKAGE, androidJoinUrl, inviteToken, isAndroid } from "../src/lib/open-app";

const token = "3f2b9c1e-7a44-4b0e-9d2a-1c5e8f6a0b7d";

describe("inviteToken", () => {
  it("reads the token of a French or English invite address", () => {
    expect(inviteToken(`/join/${token}/`)).toBe(token);
    expect(inviteToken(`/en/join/${token}`)).toBe(token);
  });

  it("refuses a broken address", () => {
    expect(inviteToken("/join/")).toBeNull();
    expect(inviteToken("/join/short/")).toBeNull();
    expect(inviteToken(`/join/${token}/extra/`)).toBeNull();
    expect(inviteToken("/join/<script>alert(1)</script>/")).toBeNull();
  });
});

describe("androidJoinUrl", () => {
  it("opens the invitation in the app, else the download page", () => {
    const url = androidJoinUrl(token, "https://tallyno.com/telecharger/");
    expect(url).toBe(
      `intent://join/${token}#Intent;scheme=tallyno;package=${ANDROID_PACKAGE};` +
        "S.browser_fallback_url=https%3A%2F%2Ftallyno.com%2Ftelecharger%2F;end",
    );
  });
});

describe("isAndroid", () => {
  it("tells an Android phone from the rest", () => {
    expect(isAndroid("Mozilla/5.0 (Linux; Android 13; SM-A145F)")).toBe(true);
    expect(isAndroid("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)")).toBe(false);
    expect(isAndroid("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe(false);
  });
});
