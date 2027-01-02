import { readFileSync } from "node:fs";
import { join } from "node:path";
import { translator, type Locale } from "../../_lib/i18n";
import {
  legalBodyFile,
  legalCopy,
  type LegalPage as LegalPageName,
} from "../../_lib/legal";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "../JsonLd";
import { legalLd } from "../../_lib/structured-data";
import "./home.css";
import "./legal.css";

/**
 * One shell for `/terms` and `/privacy`, in both languages.
 *
 * The body is read from `content/legal/` at build time and set as HTML. That
 * is the same trust boundary the documentation pages work under: repository
 * content written by us, never anything submitted. Nothing on this page is
 * user input and nothing here is interpolated into the markup.
 *
 * The section list is derived from the body's own `<h2 id>`s rather than kept
 * beside it, so a clause renumbered in the HTML cannot leave a contents list
 * pointing at the old numbering — a drift the documentation manifest has to
 * police with a test, and which this shape makes impossible.
 */
export function LegalPageContent({
  page,
  locale = "en",
}: {
  page: LegalPageName;
  locale?: Locale;
}) {
  const t = translator(locale);
  const copy = legalCopy(page, locale);
  const body = readFileSync(
    join(process.cwd(), legalBodyFile(page, locale)),
    "utf8",
  );
  const sections = [
    ...body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g),
  ].map(([, id, title]) => ({ id, title }));

  return (
    <div className="marketing-site legal-page">
      <a className="skip-link" href="#main-content">
        {t("Skip to content")}
      </a>
      <JsonLd data={legalLd(page, locale)} />
      <Header locale={locale} />
      <main id="main-content">
        <header className="legal-head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.heading}</h1>
          <p className="legal-effective">{copy.effective}</p>
        </header>
        <div className="legal-body-wrap">
          <nav className="legal-toc" aria-label={copy.heading}>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article
            className="legal-body"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </div>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
