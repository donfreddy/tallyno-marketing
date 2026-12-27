import type { Lang } from "../i18n";

/**
 * What real users say about Tallyno. Empty until someone agrees, in writing,
 * to be quoted: never invent one, never polish the words beyond typos. The
 * section stays hidden while the list is empty.
 */
export interface Testimonial {
	/** The words, as said, in the language they were said in. */
	quote: string;
	/** The language of the quote; the English page shows it as is. */
	lang: Lang;
	/** First name, or first name and initial, as the person accepted. */
	name: string;
	/** What they do in their group, in both languages. */
	role: Record<Lang, string>;
	/** When the person agreed to be quoted (YYYY-MM-DD), and how. */
	consent: { date: string; how: "whatsapp" | "email" | "sms" };
}

export const testimonials: Testimonial[] = [];
