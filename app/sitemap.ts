import type { MetadataRoute } from "next";
import { SITE_URL } from "./_lib/site";
import { DOCS, href } from "./(en)/docs/_lib/nav";

export const dynamic = "force-static";

/** Only published translations get alternates. English remains the default. */
export default function sitemap(): MetadataRoute.Sitemap {
  const marketing = [
    { en: SITE_URL, fr: `${SITE_URL}/fr`, priority: 1 },
    {
      en: `${SITE_URL}/enterprise`,
      fr: `${SITE_URL}/fr/enterprise`,
      priority: 0.9,
    },
    {
      en: `${SITE_URL}/pricing`,
      fr: `${SITE_URL}/fr/pricing`,
      priority: 0.9,
    },
    // Low priority, but they must be listed: check-seo fails any exported
    // page the sitemap does not offer, and both are linked from the
    // application's sign-in screen.
    { en: `${SITE_URL}/terms`, fr: `${SITE_URL}/fr/terms`, priority: 0.3 },
    { en: `${SITE_URL}/privacy`, fr: `${SITE_URL}/fr/privacy`, priority: 0.3 },
  ].flatMap(({ en, fr, priority }) =>
    [en, fr].map((url) => ({
      url,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { en, fr, "x-default": en } },
    })),
  );
  return [
    ...marketing,
    ...DOCS.flatMap((d) =>
      (["en", "fr"] as const).map((locale) => ({
        url: `${SITE_URL}${href(d.slug, locale)}`,
        alternates: {
          languages: {
            en: SITE_URL + href(d.slug),
            fr: SITE_URL + href(d.slug, "fr"),
            "x-default": SITE_URL + href(d.slug),
          },
        },
        changeFrequency: "monthly" as const,
        priority:
          d.slug === "" ? 0.9 : d.slug === "install-firetower" ? 0.8 : 0.7,
      })),
    ),
  ];
}
