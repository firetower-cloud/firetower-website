import type { Metadata } from "next";
import { NAME, SITE_URL, TAGLINE, META_DESCRIPTION } from "../site";
import { ENTERPRISE_TITLE, ENTERPRISE_DESCRIPTION } from "../enterprise";
import { localizedHref, type Locale } from "./index";
import { legalCopy } from "../legal";
import { pricingCopy } from "../pricing-copy";

export const frenchHomeTitle =
  "Firetower — Vos agents de code, toujours actifs";
export const frenchHomeDescription =
  "Faites travailler vos équipes d’agents IA 24 h/24 sur votre infrastructure. Partagez vos compétences et vos abonnements. Choisissez vos agents et vos modèles.";
export const frenchEnterpriseTitle =
  "Firetower Entreprise — Déploiement, workflows et assistance";
export const frenchEnterpriseDescription =
  "Déployez Firetower sur votre infrastructure avec l’équipe produit. Faites-vous accompagner pour configurer vos workflows et former vos équipes.";

export function marketingMetadata(
  locale: Locale,
  page: "home" | "enterprise" | "terms" | "privacy" | "pricing",
): Metadata {
  if (page === "terms" || page === "privacy") return legalMetadata(locale, page);
  if (page === "pricing") return pricingMetadata(locale);
  const en = page === "home" ? "/" : "/enterprise";
  const fr = localizedHref(en, "fr");
  const path = locale === "fr" ? fr : en;
  const title =
    page === "home"
      ? locale === "fr"
        ? frenchHomeTitle
        : `${NAME} — ${TAGLINE}`
      : locale === "fr"
        ? frenchEnterpriseTitle
        : ENTERPRISE_TITLE;
  const description =
    page === "home"
      ? locale === "fr"
        ? frenchHomeDescription
        : META_DESCRIPTION
      : locale === "fr"
        ? frenchEnterpriseDescription
        : ENTERPRISE_DESCRIPTION;
  const imagePath = path === "/" ? "" : path;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `${SITE_URL}${en}`,
        fr: `${SITE_URL}${fr}`,
        "x-default": `${SITE_URL}${en}`,
      },
      ...(page === "enterprise" && locale === "en"
        ? { types: { "text/markdown": `${SITE_URL}/enterprise.md` } }
        : {}),
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: NAME,
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      images: [
        {
          url: `${SITE_URL}${imagePath}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: `${SITE_URL}${imagePath}/twitter-image`,
          width: 1200,
          height: 600,
          alt: title,
        },
      ],
    },
  };
}

/**
 * Terms and Privacy.
 *
 * Their own function rather than three more ternaries in `marketingMetadata`:
 * the titles and descriptions already live together in `legal.ts`, keyed by
 * page and locale, so there is nothing here to choose between.
 *
 * No `text/markdown` alternate. The Enterprise page has one because it is a
 * sales document agents are meant to read; a contract is not improved by
 * being easier to summarise.
 */
function legalMetadata(locale: Locale, page: "terms" | "privacy"): Metadata {
  const en = legalCopy(page, "en").path;
  const fr = legalCopy(page, "fr").path;
  const { title, description, path } = {
    ...legalCopy(page, locale),
    path: locale === "fr" ? fr : en,
  };
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `${SITE_URL}${en}`,
        fr: `${SITE_URL}${fr}`,
        "x-default": `${SITE_URL}${en}`,
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: NAME,
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      images: [
        {
          url: `${SITE_URL}${path}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: `${SITE_URL}${path}/twitter-image`,
          width: 1200,
          height: 600,
          alt: title,
        },
      ],
    },
  };
}

/** `/pricing`. Same shape as the legal pages; its copy lives in `pricing-copy.ts`. */
function pricingMetadata(locale: Locale): Metadata {
  const en = pricingCopy("en").path;
  const fr = pricingCopy("fr").path;
  const { title, description } = pricingCopy(locale);
  const path = locale === "fr" ? fr : en;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `${SITE_URL}${en}`,
        fr: `${SITE_URL}${fr}`,
        "x-default": `${SITE_URL}${en}`,
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: NAME,
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      images: [
        { url: `${SITE_URL}${path}/opengraph-image`, width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        { url: `${SITE_URL}${path}/twitter-image`, width: 1200, height: 600, alt: title },
      ],
    },
  };
}
