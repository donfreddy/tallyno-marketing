import type { Lang } from "../i18n";

/**
 * App screens, rendered from the real app: the golden images of
 * tallyno-mobile (test/goldens/goldens/<name>/light_360.png for French,
 * en_light_360.png for English), cropped to 720x1400 from the top and saved
 * as WebP under /screens/ and /screens/en/. Re-render them there when a
 * screen changes. The English create screen is cut at 1380 and padded white,
 * so the link under the time card is not shown half cut.
 */
export interface Screen {
  src: Record<Lang, string>;
  width: number;
  height: number;
  alt: Record<Lang, string>;
  /** The golden the image comes from (tallyno-mobile). */
  source: string;
}

const size = { width: 720, height: 1400 } as const;

export const screens = {
  create: {
    src: { fr: "/screens/tontine-create.webp", en: "/screens/en/tontine-create.webp" },
    ...size,
    alt: {
      fr: "Création d'une tontine dans Tallyno : la date de la prochaine réunion, puis le rythme, le dernier samedi de chaque mois.",
      en: "Creating a njangi in Tallyno: the date of the next meeting, then the rhythm, the last Saturday of each month.",
    },
    source: "create_tontine_2_rules",
  },
  round: {
    src: { fr: "/screens/tontine-round.webp", en: "/screens/en/tontine-round.webp" },
    ...size,
    alt: {
      fr: "Le tour en cours dans Tallyno : 25 000 FCFA reçus sur 125 000, un paiement à confirmer, deux à payer, un reçu.",
      en: "The current round in Tallyno: 25,000 FCFA received of 125,000, one payment to confirm, two to pay, one received.",
    },
    source: "tontine_round_member",
  },
  members: {
    src: { fr: "/screens/tontine-members.webp", en: "/screens/en/tontine-members.webp" },
    ...size,
    alt: {
      fr: "Les membres d'une tontine dans Tallyno, avec un paiement en retard signalé en rouge.",
      en: "The members of a njangi in Tallyno, with a late payment flagged in red.",
    },
    source: "tontine_members_treasurer",
  },
  calendar: {
    src: { fr: "/screens/tontine-calendar.webp", en: "/screens/en/tontine-calendar.webp" },
    ...size,
    alt: {
      fr: "Le calendrier d'une tontine dans Tallyno : les tours remis, le tour en cours et les suivants, avec leur date.",
      en: "A njangi's calendar in Tallyno: the rounds paid out, the current round and the next ones, with their dates.",
    },
    source: "tontine_calendar_member",
  },
  balances: {
    src: { fr: "/screens/split-balances.webp", en: "/screens/en/split-balances.webp" },
    ...size,
    alt: {
      fr: "Les soldes d'un groupe de dépenses dans Tallyno : ce que tu dois, et à qui.",
      en: "The balances of an expense group in Tallyno: what you owe, and to whom.",
    },
    source: "split_balances_owe",
  },
} satisfies Record<string, Screen>;
