/**
 * One place for every fact the site repeats — the canonical origin, the
 * product's one-line description, the links in the nav and the footer.
 *
 * The origin in particular is load-bearing: it is the canonical URL, the
 * `metadataBase` for every relative OG image, the host in robots.txt, and
 * the prefix of every entry in the sitemap. Changing the domain should be
 * this line and nothing else.
 */
export const SITE_URL = "https://usefiretower.com";

export const NAME = "Firetower";

/**
 * The application's own heading, from `SIGN_HEADING` in the onboarding copy.
 * The site and the product say the same thing; reuse it.
 */
export const TAGLINE = "Your coding agents, always on.";

export const SUMMARY = "Firetower runs teams of AI coding agents in cloud sandboxes or on infrastructure you own. Share skills and agent accounts, bring your own subscriptions, and keep work moving. Built for enterprise. Unopinionated harness, model agnostic.";

/** Shorter, for cards and social where 160 characters is the budget. */
export const META_DESCRIPTION = "Run Claude Code, Codex and other coding agents 24/7 — in Firetower Cloud sandboxes or on your own infrastructure. Share skills, manage access, bring your own subscriptions.";

/**
 * Firetower Cloud — the hosted control plane, and the site's primary call to
 * action everywhere a platform download used to be.
 *
 * It serves the same interface as the native shells did: `desktop/src` in the
 * application repository is what `ft-server` embeds and answers with at `/`,
 * so "open it in a browser" and "the app" are the same product rather than a
 * cut-down version of it. The desktop installers this replaced stopped being
 * built in the application repository's CI, and the last ones published were
 * `desktop-v0.52.0` on 14 December 2026.
 */
export const CLOUD_URL = "https://cloud.usefiretower.com";

export const REPO_URL = "https://github.com/firetower-cloud/firetower";
export const DISCORD_URL = "https://discord.gg/YyCw4WnppE";
export const ENTERPRISE_BOOKING_URL = "https://calendly.com/kevin-westlabs/firetower-enterprise";
export const REPO_RAW = "https://raw.githubusercontent.com/firetower-cloud/firetower/main";
export const LICENSE = "AGPL-3.0-only";
export const AUTHOR = "Westlabs LLC";

/**
 * The GA4 property. Public by design — it ships in the page source of every
 * static build, so there is nothing to hide in an environment variable and a
 * missing one would silently turn measurement off.
 *
 * This is mounted on every deploy, previews included, so PR channel traffic
 * lands in the same property as production. Filter it in GA4 by hostname if
 * it ever gets loud.
 */
export const GA_MEASUREMENT_ID = "G-4MV57HMRFX";
