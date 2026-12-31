import { translator, type Locale } from "../../_lib/i18n";
import { CLOUD_URL } from "../../_lib/site";

/**
 * The site's primary call to action, in the nav, the hero and the closing
 * section.
 *
 * It replaced `DownloadButton`, which resolved the visitor's platform against
 * the application repository's release feed and offered them an installer.
 * There are no installers any more, so there is nothing to resolve: one link,
 * the same one for everybody, rendered on the server with no release feed to
 * fetch and no snapshot to keep in step. The mobile applications are still
 * built and still shipped — they moved to `/docs/join`, which is where
 * somebody looking for a device goes.
 *
 * Not a `next/link`: this leaves the site for a different host, and `Link`
 * would prefetch a route that does not exist in this export.
 */
export function CloudButton({
  locale = "en",
  className = "",
}: {
  locale?: Locale;
  className?: string;
}) {
  const t = translator(locale);
  return (
    <a className={`button cloud-cta ${className}`.trim()} href={CLOUD_URL}>
      {t("Start Firetower Cloud")}
    </a>
  );
}
