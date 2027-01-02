import { LegalPageContent } from "../../../_components/site/LegalPage";
import { marketingMetadata } from "../../../_lib/i18n/metadata";
export const dynamic = "force-static";
export const metadata = marketingMetadata("fr", "privacy");
export default function Page() {
  return <LegalPageContent page="privacy" locale="fr" />;
}
