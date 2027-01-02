import { renderOgImage } from "../../../_lib/og";
import { legalCopy } from "../../../_lib/legal";
export const dynamic = "force-static";
export function GET() {
  const copy = legalCopy("privacy", "fr");
  return renderOgImage({
    title: copy.heading,
    description: copy.description,
    section: copy.effective,
    label: copy.eyebrow,
    footer: copy.ogFooter,
    path: `usefiretower.com${copy.path}`,
    format: "og",
  });
}
