/**
 * The site's two languages. French lives at the root (Tallyno's first
 * market), English under /en/ with English slugs. Each page knows its route,
 * so the layout links both versions (hreflang) and the footer switches to
 * the same page in the other language.
 *
 * vercel.json sends visitors whose browser asks for English first from / to
 * /en/, unless they picked a language with the switch (cookie `lang`).
 */
export const langs = ["fr", "en"] as const;
export type Lang = (typeof langs)[number];

export const routes = {
	home: { fr: "/", en: "/en/" },
	download: { fr: "/telecharger/", en: "/en/download/" },
	terms: { fr: "/conditions/", en: "/en/terms/" },
	privacy: { fr: "/confidentialite/", en: "/en/privacy/" },
	join: { fr: "/join/", en: "/en/join/" },
} as const;

export type Route = keyof typeof routes;

export function path(route: Route, lang: Lang): string {
	return routes[route][lang];
}

export const otherLang = (lang: Lang): Lang => (lang === "fr" ? "en" : "fr");

/** Each language named in itself, as the switch shows it. */
export const langNames: Record<Lang, string> = { fr: "Français", en: "English" };

export const ogLocales: Record<Lang, string> = { fr: "fr_FR", en: "en_US" };

/**
 * Amounts as the app shows them: French grouping with a narrow no-break
 * space, English with commas.
 */
export function formatAmount(amount: number, lang: Lang = "fr"): string {
	return lang === "fr"
		? new Intl.NumberFormat("fr-FR").format(amount).replace(/\s/g, " ")
		: new Intl.NumberFormat("en-US").format(amount);
}
