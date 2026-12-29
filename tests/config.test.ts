import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { androidDownloadFor, stores } from "../src/config";

describe("the Android button", () => {
  const apk = "https://drive.google.com/file/d/x/view";
  const play = "https://play.google.com/store/apps/details?id=com.lehmora.tallyno";

  it("goes to the file while Google Play is closed", () => {
    expect(androidDownloadFor({ android: { open: false, url: play }, androidApk: apk })).toBe(apk);
  });

  it("goes to Google Play once it opens", () => {
    expect(androidDownloadFor({ android: { open: true, url: play }, androidApk: apk })).toBe(play);
  });

  it("says the size of the file it sends to", () => {
    expect(stores.androidApkSizeMb).toBeGreaterThan(0);
  });
});

describe("assetlinks.json", () => {
  const links = JSON.parse(readFileSync("public/.well-known/assetlinks.json", "utf8"));
  const prints: string[] = links[0].target.sha256_cert_fingerprints;

  it("names the release key only, never a debug key", () => {
    expect(prints).toEqual([
      "78:5D:67:E4:1F:CD:DE:0B:B8:69:3E:9F:BA:03:84:1E:A6:D6:CE:BC:8C:3F:2A:8C:C7:76:6B:3F:48:00:DB:48",
    ]);
  });
});
