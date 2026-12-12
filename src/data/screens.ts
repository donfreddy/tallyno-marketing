import type { Lang } from "../i18n";

/**
 * App screens, rendered from the real app: the golden images of
 * tallyno-mobile (test/goldens/goldens/<name>/light_360.png), cropped to
 * 720x1400 and saved as WebP. Re-render them there when a screen changes.
 * The goldens are French: the English page shows the same screens, with
 * English alt text.
 */
export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: Record<Lang, string>;
  /** The golden the image comes from (tallyno-mobile). */
  source: string;
}

const size = { width: 720, height: 1400 } as const;

export const screens = {
  create: {
    src: "/screens/tontine-create.webp",
    ...size,
    alt: {
      fr: "Création d'une tontine dans Tallyno : la cotisation, 25 000 FCFA, et le rythme, le dernier samedi de chaque mois.",
      en: "Creating a tontine in Tallyno: the contribution, 25,000 FCFA, and the schedule, the last Saturday of every month.",
    },
    source: "create_tontine_2_rules",
  },
  round: {
    src: "/screens/tontine-round.webp",
    ...size,
    alt: {
      fr: "Le tour en cours dans Tallyno : 25 000 FCFA reçus sur 125 000, un paiement à confirmer, deux à payer, un reçu.",
      en: "The current round in Tallyno: 25,000 FCFA received of 125,000, one payment to confirm, two to pay, one received.",
    },
    source: "tontine_round_member",
  },
  members: {
    src: "/screens/tontine-members.webp",
    ...size,
    alt: {
      fr: "Les membres d'une tontine dans Tallyno, avec un paiement en retard signalé en rouge.",
      en: "The members of a tontine in Tallyno, with a late payment flagged in red.",
    },
    source: "tontine_members_treasurer",
  },
  calendar: {
    src: "/screens/tontine-calendar.webp",
    ...size,
    alt: {
      fr: "Le calendrier d'une tontine dans Tallyno : les tours remis, le tour en cours et les suivants, avec leur date.",
      en: "A tontine's calendar in Tallyno: the rounds paid out, the current round and the next ones, with their dates.",
    },
    source: "tontine_calendar_member",
  },
  balances: {
    src: "/screens/split-balances.webp",
    ...size,
    alt: {
      fr: "Les soldes d'un groupe de dépenses dans Tallyno : ce que tu dois, et à qui.",
      en: "The balances of an expense group in Tallyno: what you owe, and to whom.",
    },
    source: "split_balances_owe",
  },
} satisfies Record<string, Screen>;
