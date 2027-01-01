/**
 * What Firetower Cloud costs, and what the same machine costs elsewhere.
 *
 * ## Our own figures are not here yet
 *
 * [`OURS`] is `null`, and everything that draws a price checks it. The
 * catalogue is not in this repository or in the application's: it is read
 * live from the supplier plus margin and served by `backend`, and the one
 * file that looks like it holds prices disqualifies itself —
 * `machines/wire.rs` says of `fixtures/machines-v1.json`, *"Shape rather
 * than values — the fixture's figures are invented."* `/api/v1/machines/
 * shapes` on Firetower Cloud answers 401 without an administrator's session.
 *
 * So the sizes and the rates are the owner's to supply. Fill [`OURS`] in and
 * every view below stops drawing its pending state. Nothing else changes.
 *
 * ## No supplier is named, here or anywhere
 *
 * The application enforces this in `machines/no_provider.rs`, with a test
 * that greps the whole module against a list of names. Its reason applies to
 * a pricing page with more force than to a source file: naming the supplier
 * publishes its part numbers, and beside a catalogue that is the margin on
 * every tier. The website holds the same line.
 */

/** The plan. Asserted in the application's `buy-organisation.test.tsx`. */
export const PLAN = {
  name: "Team",
  /** `TEAM.centsPerSeat` in `desktop/src/ui/BuyOrganisation.tsx`. */
  centsPerSeat: 1500,
  /** `billing::RETENTION_DAYS`, and the signup card's *6 months*. */
  retentionDays: 180,
  /** `MAX_SEATS` in the same file. */
  maxSeats: 500,
} as const;

export type Size = {
  /** What the product calls it, not a supplier's part number. */
  name: string;
  cpus: number;
  memoryGb: number;
  diskGb: number;
  /** US dollars per hour, wall-clock, while the machine is up. */
  perHour: number;
};

/**
 * Our catalogue, and the comparison's reference size.
 *
 * `null` until the owner supplies it — see the module note. `reference` is
 * the size the comparison prices on every provider; it has to be one of
 * `sizes`, which [`referenceSize`] checks.
 */
export const OURS: { sizes: Size[]; reference: string } | null = null;

export const HOURS_PER_MONTH = 730;

export function referenceSize(): Size | null {
  if (!OURS) return null;
  const size = OURS.sizes.find((s) => s.name === OURS.reference);
  if (!size)
    throw new Error(
      `pricing.ts: reference size "${OURS.reference}" is not in the catalogue`,
    );
  return size;
}

/**
 * A competitor, and the arithmetic that produced its figure.
 *
 * **Every row is derived from the provider's own published rates**, computed
 * here rather than copied from anybody's comparison. That is not pedantry:
 * the table this was checked against had E2B, Cloudflare, Modal and Vercel
 * right and two others wrong — Daytona at a rate its own pricing page does
 * not offer, and Railway at roughly twice what its published per-minute
 * figures come to. Both are absent below rather than guessed, along with
 * every provider whose rate cannot be resolved to one number from a primary
 * source.
 *
 * `workings` is shown on the page. A comparison a reader cannot check is an
 * assertion.
 */
export type Rival = {
  name: string;
  perHour: number;
  /** How the figure was reached, in the provider's own units. */
  workings: string;
  source: string;
  /** Set where the provider does not bill wall-clock. */
  caveat?: string;
};

/** Verified against each provider's published rates on this date. */
export const VERIFIED_ON = "2027-01-01";

/** The spec every figure below is priced at. */
export const REFERENCE_SPEC = "4 vCPU / 8 GB";

export const RIVALS: Rival[] = [
  {
    name: "E2B",
    perHour: 0.3312,
    workings: "$0.000014/vCPU-s × 4 × 3600 + $0.0000045/GiB-s × 8 × 3600",
    source: "https://e2b.dev/pricing",
  },
  {
    name: "Cloudflare",
    perHour: 0.36,
    workings: "$0.000020/vCPU-s × 4 × 3600 + $0.0000025/GiB-s × 8 × 3600",
    source: "https://developers.cloudflare.com/containers/pricing/",
  },
  {
    name: "Modal",
    perHour: 0.4748,
    workings:
      "$0.0000131/core-s × 2 × 3600 + $0.00000222/GiB-s × 8 × 3600, ×3 — " +
      "Modal counts 2 vCPU to a core and charges non-preemptible work at 3×",
    source: "https://modal.com/pricing",
  },
  {
    name: "Vercel Sandbox",
    perHour: 0.6816,
    workings: "$0.128/CPU-h × 4 + $0.0212/GB-h × 8, in iad1",
    source: "https://vercel.com/docs/sandbox/pricing",
    caveat:
      "Vercel bills active CPU rather than wall-clock. An agent that spends " +
      "most of an hour waiting on a model uses a fraction of this.",
  },
];

/** `$0.036` — three decimals, because the third is real money over a month. */
export const rate = (perHour: number) => `$${perHour.toFixed(3)}`;

/** `$26` — whole dollars, because a month's figure is read not multiplied. */
export const perMonth = (perHour: number) =>
  `$${Math.round(perHour * HOURS_PER_MONTH).toLocaleString("en-US")}`;

/** `$15` from 1500 cents. */
export const money = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

/** How many times dearer than us, or null while we have no figure. */
export function multiple(perHour: number): number | null {
  const ours = referenceSize();
  return ours ? perHour / ours.perHour : null;
}
