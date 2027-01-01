import type { Locale } from "./i18n";

/** Titles and descriptions for `/pricing`, in both languages. */
export const PRICING_COPY = {
  en: {
    path: "/pricing",
    title: "Pricing — Firetower Cloud",
    description:
      "$15 per seat a month, plus metered time on the machines your agents run on. Compared with every sandbox provider that publishes enough to price the same machine.",
    ogTitle: "The same machine, for less",
    ogFooter: "Seats, machines, and the same machine elsewhere.",
  },
  fr: {
    path: "/fr/pricing",
    title: "Tarifs — Firetower Cloud",
    description:
      "15 $ par siège et par mois, plus le temps machine décompté. Comparé à chaque fournisseur de sandboxes qui publie de quoi chiffrer la même machine.",
    ogTitle: "La même machine, moins cher",
    ogFooter: "Sièges, machines, et la même machine ailleurs.",
  },
} as const;

export const pricingCopy = (locale: Locale) => PRICING_COPY[locale];
