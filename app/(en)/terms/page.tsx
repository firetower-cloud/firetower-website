import { LegalPageContent } from "../../_components/site/LegalPage";
import { marketingMetadata } from "../../_lib/i18n/metadata";
export const dynamic = "force-static";
export const metadata = marketingMetadata("en", "terms");
export default function Page() {
  return <LegalPageContent page="terms" />;
}
