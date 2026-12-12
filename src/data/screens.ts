/**
 * App screens, rendered from the real app: the golden images of
 * tallyno-mobile (test/goldens/goldens/<name>/light_360.png), cropped to
 * 720x1400 and saved as WebP. Re-render them there when a screen changes.
 */
export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The golden the image comes from (tallyno-mobile). */
  source: string;
}

const size = { width: 720, height: 1400 } as const;

export const screens = {
  create: {
    src: "/screens/tontine-create.webp",
    ...size,
    alt: "Création d'une tontine dans Tallyno : la cotisation, 25 000 FCFA, et le rythme, le dernier samedi de chaque mois.",
    source: "create_tontine_2_rules",
  },
  round: {
    src: "/screens/tontine-round.webp",
    ...size,
    alt: "Le tour en cours dans Tallyno : 25 000 FCFA reçus sur 125 000, un paiement à confirmer, deux à payer, un reçu.",
    source: "tontine_round_member",
  },
  members: {
    src: "/screens/tontine-members.webp",
    ...size,
    alt: "Les membres d'une tontine dans Tallyno, avec un paiement en retard signalé en rouge.",
    source: "tontine_members_treasurer",
  },
  calendar: {
    src: "/screens/tontine-calendar.webp",
    ...size,
    alt: "Le calendrier d'une tontine dans Tallyno : les tours remis, le tour en cours et les suivants, avec leur date.",
    source: "tontine_calendar_member",
  },
  balances: {
    src: "/screens/split-balances.webp",
    ...size,
    alt: "Les soldes d'un groupe de dépenses dans Tallyno : ce que tu dois, et à qui.",
    source: "split_balances_owe",
  },
} satisfies Record<string, Screen>;
