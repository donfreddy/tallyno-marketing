import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Rule = { source: string; destination: string; has?: unknown[]; missing?: unknown[] };
const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  redirects: Rule[];
  rewrites: Rule[];
};

describe("vercel.json", () => {
  it("turns the short links written by the app into a provenance", () => {
    const short = vercel.redirects.find((r) => r.source.startsWith("/:via"));
    expect(short?.source).toBe("/:via(wa|recap){/}?");
    expect(short?.destination).toBe("/?via=:via");
  });

  it("serves every invite address from the join page, English first for an English browser", () => {
    const join = vercel.rewrites.filter((r) => r.source === "/join/(.+)");
    expect(join.map((r) => r.destination)).toEqual([
      "/en/join/index.html",
      "/en/join/index.html",
      "/join/index.html",
    ]);
    // The catch-all comes last and asks nothing.
    expect(join[2].has).toBeUndefined();
  });

  it("reads the invite preview from the API, on the same origin", () => {
    const preview = vercel.rewrites.find((r) => r.source === "/invite-preview/:token");
    expect(preview?.destination).toBe("https://api.tallyno.com/v1/invites/:token/preview");
  });
});
