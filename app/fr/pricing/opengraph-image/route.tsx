import { renderOgImage } from "../../../_lib/og";
import { pricingCopy } from "../../../_lib/pricing-copy";
export const dynamic = "force-static";
export function GET() {
  const copy = pricingCopy("fr");
  return renderOgImage({
    title: copy.ogTitle,
    description: copy.description,
    section: "Tarifs",
    label: "Firetower Cloud",
    footer: copy.ogFooter,
    path: `usefiretower.com${copy.path}`,
    format: "og",
  });
}
