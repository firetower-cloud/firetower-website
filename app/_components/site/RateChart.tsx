import { translator, type Locale } from "../../_lib/i18n";
import "./pricing.css";
import {
  RIVALS,
  REFERENCE_SPEC,
  VERIFIED_ON,
  rate,
  referenceSize,
  multiple,
} from "../../_lib/pricing";

/**
 * One machine, priced on every provider that publishes enough to price it.
 *
 * Bars rather than a table because the only claim is *how much bigger*, and a
 * reader should get that without reading a number. The figures are beside the
 * bars anyway, so the chart is not the only way to the data — which is also
 * what makes it fine at 380px, where the bars are short and the numbers do
 * the work.
 *
 * The stylesheet is imported here rather than by the pages: this component
 * owns `.rate-chart` and is used by both `/pricing` and the homepage
 * section, and the homepage imports only `home.css`. Without it the chart
 * renders on the homepage as a column of unstyled text.
 *
 * No JavaScript. Widths are inline percentages computed at build time, so
 * this renders identically in the static export and in a feed reader.
 */
export function RateChart({
  locale = "en",
  showWorkings = false,
}: {
  locale?: Locale;
  showWorkings?: boolean;
}) {
  const t = translator(locale);
  const ours = referenceSize();
  const ceiling = Math.max(...RIVALS.map((r) => r.perHour));

  return (
    <figure className="rate-chart">
      {/* The spec stays out of the translated strings: it is a constant
          read from the catalogue, and baking it into a key would mean a
          size change silently falling back to an untranslated sentence. */}
      <figcaption>
        <strong>
          {t("One machine, per hour")} · {REFERENCE_SPEC}
        </strong>
        <span>
          {t("Each provider's own published rates, at full use.")}{" "}
          <time dateTime={VERIFIED_ON}>{VERIFIED_ON}</time>
        </span>
      </figcaption>

      <div className="bars">
        <div className={"bar-row ours" + (ours ? "" : " pending")}>
          <span className="bar-name">Firetower Cloud</span>
          <span className="bar-track">
            <span
              className="bar"
              style={{ width: ours ? `${(ours.perHour / ceiling) * 100}%` : "14%" }}
            />
          </span>
          <span className="bar-value">
            {ours ? rate(ours.perHour) : t("figure pending")}
          </span>
        </div>

        {RIVALS.map((r) => {
          const x = multiple(r.perHour);
          return (
            <div className="bar-row" key={r.name}>
              <span className="bar-name">{r.name}</span>
              <span className="bar-track">
                <span
                  className="bar"
                  style={{ width: `${(r.perHour / ceiling) * 100}%` }}
                />
              </span>
              <span className="bar-value">
                {rate(r.perHour)}
                {x ? <b> {x.toFixed(x < 10 ? 1 : 0)}×</b> : null}
              </span>
            </div>
          );
        })}
      </div>

      {showWorkings && (
        <div className="workings">
          <p>
            {t(
              "Every figure is computed from the provider's own published rates, at the spec above. Check them:",
            )}
          </p>
          <ul>
            {RIVALS.map((r) => (
              <li key={r.name}>
                <a href={r.source} target="_blank" rel="noopener noreferrer">
                  {r.name}
                </a>
                <code>{r.workings}</code>
                {r.caveat && <em>{r.caveat}</em>}
              </li>
            ))}
          </ul>
          <p className="workings-note">
            {t(
              "Providers whose rate cannot be resolved to one number from their own published pricing are left out rather than estimated.",
            )}
          </p>
        </div>
      )}
    </figure>
  );
}
