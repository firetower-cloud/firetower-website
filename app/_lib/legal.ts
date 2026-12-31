import type { Locale } from "./i18n";

/**
 * The two legal pages, and the facts both of them repeat.
 *
 * Their bodies are HTML in `content/legal/`, not translator keys. The
 * translator is keyed by English source text and throws on a miss, which is
 * right for a button label and wrong for forty paragraphs of contract: a
 * clause reworded in English would take the French page down with it at build
 * time. Documentation already had this shape and solved it the same way.
 *
 * The French bodies both close by saying the English governs. A translated
 * contract that drifts is worse than no translation, and that sentence is
 * what makes the drift survivable.
 */
export type LegalPage = "terms" | "privacy";

export const LEGAL_PAGES: readonly LegalPage[] = ["terms", "privacy"];

/** Shown on the page and in the metadata. ISO, so it sorts and parses. */
export const EFFECTIVE = "2026-12-31";

export const LEGAL_COPY = {
  terms: {
    en: {
      path: "/terms",
      eyebrow: "Legal",
      heading: "Terms of Service",
      title: "Terms of Service — Firetower Cloud",
      description:
        "The terms governing Firetower Cloud: what the service does, acceptable use for AI coding agents, billing, liability and governing law.",
      effective: "Effective 31 December 2026",
      ogFooter: "Westlabs LLC · Firetower Cloud",
    },
    fr: {
      path: "/fr/terms",
      eyebrow: "Mentions légales",
      heading: "Conditions d’utilisation",
      title: "Conditions d’utilisation — Firetower Cloud",
      description:
        "Les conditions régissant Firetower Cloud : le service, l’usage acceptable des agents de code, la facturation, la responsabilité et le droit applicable.",
      effective: "En vigueur depuis le 31 décembre 2026",
      ogFooter: "Westlabs LLC · Firetower Cloud",
    },
  },
  privacy: {
    en: {
      path: "/privacy",
      eyebrow: "Legal",
      heading: "Privacy Policy",
      title: "Privacy Policy — Firetower Cloud",
      description:
        "What Firetower Cloud collects and for how long. Conversations are deleted within a minute of a workspace ending; usage records are kept for 180 days.",
      effective: "Effective 31 December 2026",
      ogFooter: "Conversations are deleted when a workspace ends.",
    },
    fr: {
      path: "/fr/privacy",
      eyebrow: "Mentions légales",
      heading: "Politique de confidentialité",
      title: "Politique de confidentialité — Firetower Cloud",
      description:
        "Ce que Firetower Cloud collecte et pour combien de temps. Les conversations sont supprimées en moins d’une minute après la fin d’un espace de travail.",
      effective: "En vigueur depuis le 31 décembre 2026",
      ogFooter: "Les conversations sont supprimées avec l’espace de travail.",
    },
  },
} as const;

export const legalCopy = (page: LegalPage, locale: Locale) =>
  LEGAL_COPY[page][locale];

/** Where the body lives. One file per page per language. */
export const legalBodyFile = (page: LegalPage, locale: Locale) =>
  `content/legal/${page}${locale === "fr" ? ".fr" : ""}.html`;
