import { PricingPageContent } from "../../_components/site/PricingPageContent";
import { marketingMetadata } from "../../_lib/i18n/metadata";
export const dynamic = "force-static";
export const metadata = marketingMetadata("en", "pricing");
export default function Page() {
  return <PricingPageContent />;
}
