import {
  translator,
  localizedHref,
  type LocalizedProps,
} from "../../_lib/i18n";
import Link from "next/link";
import { RateChart } from "./RateChart";
import { PLAN, money } from "../../_lib/pricing";

/**
 * The homepage's pricing section: the rate comparison, and nothing else.
 *
 * **The seat fee is stated beside the chart rather than folded into it.**
 * The owner chose a compute-rate comparison, which is what every provider in
 * it publishes — but several of them bundle machine time into a plan fee and
 * Firetower Cloud does not, so a chart that showed only the rate and said
 * nothing about seats would be true and still mislead. One line fixes it,
 * and the pricing page does the arithmetic properly.
 */
export function PricingSection({ locale = "en" }: LocalizedProps) {
  const t = translator(locale);
  return (
    <section className="full-section shell pricing-section" id="pricing">
      <div className="full-heading">
        <h2>{t("The same machine, for less.")}</h2>
        <p>
          {t(
            "Agents run on real machines, and the machine is most of the bill. Ours are priced from infrastructure we run rather than resold by the second.",
          )}
        </p>
      </div>
      <RateChart locale={locale} />
      <div className="pricing-foot">
        {/* Amount first, then one whole translated clause. Splitting a
            sentence either side of an interpolated number is how a French
            build ends up with English word order. */}
        <p>
          <strong>{money(PLAN.centsPerSeat)}</strong>{" "}
          {t("per seat a month for Firetower itself, on top of compute.")}
        </p>
        <Link className="button outline" href={localizedHref("/pricing", locale)}>
          {t("See full pricing")}
        </Link>
      </div>
    </section>
  );
}
