import {
  translator,
  localizedHref,
  type LocalizedProps,
} from "../../_lib/i18n";
import Link from "next/link";
import { DISCORD_URL } from "../../_lib/site";
export function Footer({ locale = "en" }: LocalizedProps) {
  const t = translator(locale);
  return (
    <footer className="shell site-footer">
      <span>© {new Date().getFullYear()} Westlabs LLC</span>
      <nav aria-label={t("Footer")}>
        <Link href={localizedHref("/pricing", locale)}>{t("Pricing")}</Link>
        <Link href={localizedHref("/enterprise", locale)}>
          {t("Enterprise")}
        </Link>
        <Link href={localizedHref("/docs", locale)}>{t("Documentation")}</Link>
        <a href="https://github.com/firetower-cloud/firetower">GitHub</a>
        <a href={DISCORD_URL}>{t("Contact us")}</a>
        <Link href={localizedHref("/terms", locale)}>{t("Terms")}</Link>
        <Link href={localizedHref("/privacy", locale)}>{t("Privacy")}</Link>
        <a href="https://github.com/firetower-cloud/firetower/blob/main/LICENSE">
          AGPL-3.0
        </a>
      </nav>
    </footer>
  );
}
