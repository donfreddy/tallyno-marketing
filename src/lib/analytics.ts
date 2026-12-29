/**
 * The pure parts of the site's audience count (src/components/Analytics.astro),
 * kept here so they can be tested.
 */

/**
 * An invite address, French or English: everything after /join/ is the
 * token, and never leaves the page. Source of a RegExp, so the inline
 * script of Analytics.astro uses the very same pattern.
 */
export const JOIN_TOKEN_PATTERN = "^(\\/(?:en\\/)?join\\/).+$";

/** The path sent to PostHog: an invite token is cut, the rest is kept. */
export function publicPath(pathname: string): string {
  return pathname.replace(new RegExp(JOIN_TOKEN_PATTERN), "$1");
}

/**
 * Why the production build must stop, or null. Without the key the script
 * is left out of every page and nothing is counted, silently: a production
 * deploy (VERCEL_ENV=production) refuses to go out like that. Previews and
 * local builds may go without it.
 */
export function missingAnalyticsKey(env: {
  key?: string;
  vercelEnv?: string;
}): string | null {
  if (env.vercelEnv !== "production") return null;
  if ((env.key ?? "").trim() !== "") return null;
  return "PUBLIC_POSTHOG_KEY is empty: set it in Vercel (Production) before deploying, or nothing on tallyno.com is counted.";
}
