/** The Android package of the Tallyno app (prod flavor). */
export const ANDROID_PACKAGE = "com.lehmora.tallyno";

/**
 * The token of an invite address (/join/<token>/ or /en/join/<token>/), or
 * null for a broken one. The API issues UUIDs.
 */
export function inviteToken(pathname: string): string | null {
  const match = pathname.match(/^\/(?:en\/)?join\/([A-Za-z0-9-]{8,})\/?$/);
  return match ? match[1] : null;
}

export function isAndroid(userAgent: string): boolean {
  return /Android/i.test(userAgent);
}

/**
 * An Android intent link that opens the invitation in the Tallyno app when
 * it is installed (tallyno://join/<token>), and goes to [fallbackUrl], the
 * download page, when it is not. A bare tallyno:// link does nothing on a
 * phone without the app, and those are the very visitors of the join page.
 * Same shape as the recap pages of tallyno-web.
 */
export function androidJoinUrl(token: string, fallbackUrl: string): string {
  return [
    `intent://join/${encodeURIComponent(token)}#Intent`,
    "scheme=tallyno",
    `package=${ANDROID_PACKAGE}`,
    `S.browser_fallback_url=${encodeURIComponent(fallbackUrl)}`,
    "end",
  ].join(";");
}
