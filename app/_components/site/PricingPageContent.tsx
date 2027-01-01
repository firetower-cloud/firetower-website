import {
  translator,
  localizedHref,
  type LocalizedProps,
} from "../../_lib/i18n";
import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CloudButton } from "./CloudButton";
import { RateChart } from "./RateChart";
import { JsonLd } from "../JsonLd";
import { pricingLd } from "../../_lib/structured-data";
import {
  OURS,
  PLAN,
  PLANS,
  HOURS_PER_MONTH,
  keptFor,
  money,
  rate,
  perMonth,
} from "../../_lib/pricing";
import "./home.css";
import "./pricing.css";

/**
 * `/pricing`: the plan, the machines, and the same machine elsewhere.
 *
 * Three sections in the order somebody asks the questions — what does
 * Firetower cost, what does a machine cost, and is that good. The comparison
 * comes last on purpose: a page that opens by talking about competitors is
 * arguing before it has said what it sells.
 */
export function PricingPageContent({ locale = "en" }: LocalizedProps) {
  const t = translator(locale);

  return (
    <div className="marketing-site pricing-page">
      <a className="skip-link" href="#main-content">
        {t("Skip to content")}
      </a>
      <JsonLd data={pricingLd(locale)} />
      <Header locale={locale} />
      <main id="main-content">
        <header className="pricing-head">
          <h1>{t("Pricing")}</h1>
          <p className="lead">
            {t(
              "A seat for the product, and metered time for the machines your agents run on. Bring your own agent subscriptions; we do not resell model capacity.",
            )}
          </p>
        </header>

        {!OURS && (
          /* Shown only while the catalogue is unset. See `pricing.ts` —
             the figures are the owner's to supply and are not invented
             here. */
          <aside className="pricing-draft" role="note">
            <strong>{t("Draft — machine prices are not filled in yet.")}</strong>
            <p>
              {t(
                "The plan figures and every competitor figure on this page are real. The Firetower Cloud machine sizes and rates are the one thing still to come.",
              )}
            </p>
          </aside>
        )}

        {/* ── The plan ───────────────────────────────────────────────── */}
        <section className="pricing-block" id="plan">
          <h2>{t("The plans")}</h2>
          <div className="plan-grid">
            {PLANS.map((p) => {
              const kept = p.retentionDays ? keptFor(p.retentionDays) : null;
              return (
                <div className="plan-card" key={p.name}>
                  <h3>{p.name}</h3>
                  {p.centsPerSeat !== null ? (
                    <>
                      <div className="plan-figure">
                        <strong>{money(p.centsPerSeat)}</strong>
                        <span>{t("per seat, per month")}</span>
                      </div>
                      <ul className="plan-points">
                        {/* Number first, then one whole clause — word order.
                            `keptFor` is the application's rule: never a
                            fraction of a month. */}
                        <li>
                          {kept!.value}{" "}
                          {kept!.unit === "months"
                            ? t("months of usage history.")
                            : t("days of usage history.")}
                        </li>
                        <li>
                          {p.maxMachines} {t("rented machines.")}
                        </li>
                        <li>
                          {PLAN.maxSeats} {t("seats maximum.")}
                        </li>
                        <li>
                          {t("Your own agent subscriptions, as many as you like.")}
                        </li>
                      </ul>
                    </>
                  ) : (
                    <>
                      {/* No figure, on the owner's instruction. The catalogue
                          holds a floor; publishing it would invite somebody to
                          compare it against a seat price for a different
                          thing. */}
                      <p className="plan-onprem">
                        {t(
                          "Run Firetower on your own infrastructure — your servers, your network, your data. Deployment, agent workflows and ongoing support from the team that builds it.",
                        )}
                      </p>
                      <Link
                        className="button outline plan-contact"
                        href={localizedHref("/enterprise", locale)}
                      >
                        {t("Contact us")}
                      </Link>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <p className="block-note">
            {t(
              "A seat is held from the moment an invitation is sent, so an invitation cannot put you over what you are paying for without telling you.",
            )}
          </p>
        </section>

        {/* ── The machines ───────────────────────────────────────────── */}
        <section className="pricing-block" id="machines">
          <h2>{t("The machines")}</h2>
          <p className="block-lead">
            {t(
              "Agents run on a machine. Rent one from us by the hour, or connect one you already own and pay us nothing for it.",
            )}
          </p>
          {OURS ? (
            <div className="table-wrap">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>{t("Size")}</th>
                    <th>{t("CPU")}</th>
                    <th>{t("RAM")}</th>
                    <th>{t("Disk")}</th>
                    <th>{t("Per hour")}</th>
                    <th>{t("Per month")}</th>
                  </tr>
                </thead>
                <tbody>
                  {OURS.sizes.map((s) => (
                    <tr key={s.name}>
                      <th scope="row">
                        <code>{s.name}</code>
                      </th>
                      <td>{s.cpus} vCPU</td>
                      <td>{s.memoryGb} GB</td>
                      <td>{s.diskGb} GB</td>
                      <td className="num">{rate(s.perHour)}</td>
                      <td className="num">{perMonth(s.perHour)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="pending-row">
              {t("Sizes and rates to come.")}
            </p>
          )}
          <p className="block-note">
            {t(
              "Billed by wall-clock time while a machine is up. Stop a machine and it stops costing.",
            )}{" "}
            {HOURS_PER_MONTH} {t("hours to a month in the figures above.")}
          </p>
        </section>

        {/* ── The comparison ─────────────────────────────────────────── */}
        <section className="pricing-block" id="compared">
          <h2>{t("Compared to others")}</h2>
          <p className="block-lead">
            {t(
              "The same machine, priced on every sandbox provider that publishes enough to price it. We do the arithmetic below so you can check it.",
            )}
          </p>
          <RateChart locale={locale} showWorkings />
        </section>

        <section className="pricing-cta">
          <h2>{t("Start on Firetower Cloud.")}</h2>
          <CloudButton locale={locale} />
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
