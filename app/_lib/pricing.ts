/**
 * What Firetower Cloud costs, and what the same machine costs elsewhere.
 *
 * ## Where these figures come from
 *
 * The `backend` repository, which is where the catalogue actually lives:
 * `ft-cloud-db/migrations/20261218000001_…_at_one_price.sql` seeds `shapes`,
 * and no migration after it moves a price. `price_micros_per_hour` is the
 * published figure — the one a customer is quoted — and this file carries it
 * in dollars.
 *
 * **Per month is 730 hours of the hourly rate and is stored nowhere.**
 * `catalogue.rs` calls it a card's illustration rather than a second price,
 * and `ft-cloud-api`'s tests pin $0.070 × 730 = $51.10. [`perMonth`] does the
 * same arithmetic, so the site and the product cannot drift apart.
 *
 * Plans are from the same catalogue, read after the migrations that moved
 * them: Team to $15 in `20261216000003`, its retention to 180 days and the
 * seat ceiling to 500 in `20261216000002`.
 *
 * ## What is deliberately not carried across
 *
 * `shapes` also holds **`provider_spec`** — the supplier's own part numbers —
 * and `ShapeRow::costs`, what each rack charges to run one. Neither is here
 * and neither may be. Published prices are meant to be read by customers;
 * those two columns are the supplier's identity and the margin on every tier,
 * which is the whole of what `machines/no_provider.rs` exists to keep off a
 * public surface.
 *
 * ## No supplier is named, here or anywhere
 *
 * The application enforces this in `machines/no_provider.rs`, with a test
 * that greps the whole module against a list of names. Its reason applies to
 * a pricing page with more force than to a source file: naming the supplier
 * publishes its part numbers, and beside a catalogue that is the margin on
 * every tier. The website holds the same line.
 */

export type PlanRow = {
  name: string;
  /** Cents per seat per month. `null` where the plan is quoted. */
  centsPerSeat: number | null;
  /** Days of usage history. `null` means the host's own. */
  retentionDays: number | null;
  maxMachines: number | null;
  selfServe: boolean;
};

/**
 * How long history is kept, said the way a person would say it.
 *
 * **The application's rule, ported exactly** — `keptFor` in
 * `desktop/src/ui/org-copy.ts`: months only where the days divide into them,
 * otherwise days. 180 is *6 months*; 365 is *365 days*, not *12.1666…*.
 *
 * A bare `days / 30` put that fraction on the page. The unit is returned
 * separately from the number so each can be translated without splitting a
 * sentence around the figure.
 */
export function keptFor(days: number): { value: number; unit: "months" | "days" } {
  return days % 30 === 0 && days >= 60
    ? { value: days / 30, unit: "months" }
    : { value: days, unit: "days" };
}

/**
 * What the site sells, which is not everything the catalogue holds.
 *
 * Team's $15 is pinned twice — `price_cents_per_seat` in the catalogue, and
 * `TEAM.centsPerSeat` in the application, which `buy-organisation.test.tsx`
 * asserts.
 *
 * **Business is in the catalogue and not here.** It is $45 and sellable, and
 * the owner took it off the site for now. That is a decision about what to
 * put in front of people rather than a fact about the product, so it lives in
 * this list rather than being edited out of anything upstream.
 *
 * **Enterprise carries no figure.** The catalogue has a $1,500 floor against
 * it, and the owner's instruction is not to publish one: the conversation is
 * about running Firetower on the customer's own infrastructure, and a price
 * beside that invites somebody to compare it with a seat fee for a different
 * thing. `self_serve` is false either way, so no code path can charge for it.
 */
export const PLANS: PlanRow[] = [
  { name: "Team", centsPerSeat: 1500, retentionDays: 180, maxMachines: 5, selfServe: true },
  {
    name: "Enterprise",
    centsPerSeat: null,
    retentionDays: null,
    maxMachines: null,
    selfServe: false,
  },
];

/** The one the homepage quotes: the cheapest way in. */
export const PLAN = {
  name: "Team",
  centsPerSeat: 1500,
  retentionDays: 180,
  /** `tenants::MAX_SEATS`, raised from 50. */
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
export const OURS: { sizes: Size[]; reference: string } | null = {
  // The catalogue's own sizes, minus the region suffix their display names
  // carry: `regions` left the sellable surface in `20261209000003`, so a row
  // still reading "EU" would offer a choice that is not on sale.
  sizes: [
    { name: "Small", cpus: 2, memoryGb: 4, diskGb: 40, perHour: 0.016 },
    { name: "Standard", cpus: 4, memoryGb: 8, diskGb: 80, perHour: 0.034 },
    { name: "Large", cpus: 8, memoryGb: 16, diskGb: 160, perHour: 0.07 },
    { name: "Extra large", cpus: 16, memoryGb: 32, diskGb: 640, perHour: 0.31 },
  ],
  // 4 vCPU / 8 GB is the size every sandbox provider prices against, and we
  // happen to sell exactly it — so the comparison anchors there with nothing
  // to convert and nothing to argue about.
  reference: "Standard",
};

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
 * here rather than copied from anybody's comparison.
 *
 * ## Who is missing, and why
 *
 * The fifteen-row table this was checked against reconciled on nine. The
 * other six are out, each for a stated reason rather than a shrug:
 *
 * - **Daytona** — its pricing page gives a range ($0.0706–$0.235/vCPU-h,
 *   $0.0113–$0.0162/GiB-h) that resolves to $0.37–$0.41, not the $0.331 that
 *   table carries.
 * - **Railway** — its published per-minute figures come to $0.222 on
 *   container rates or $0.445 on VM rates, against a claimed $0.833.
 * - **Novita** — says compute depends on CPU, memory and runtime, and
 *   publishes no rate to multiply.
 * - **Fly.io Sprites** — the Sprites pricing page is a 404.
 * - **Islo** — its own pricing page publishes monthly tiers only. Rates of
 *   $0.07/vCPU-h and $0.04/GB-h circulate third-hand and would give exactly
 *   $0.600, but they are not on Islo's site and a figure we cannot point at
 *   is a figure we cannot defend.
 * - **Runloop** — its pricing page now redirects to `openai.com/codex`.
 *
 * Adding any of them would lengthen the chart and weaken it. The first thing
 * a competitor does with a comparison is check their own row.
 *
 * **`workings`, `source` and `caveat` are not rendered.** They were a block on
 * the page and the owner took it off: it was a wall of arithmetic under a
 * chart that already carries the numbers. They stay here because the next
 * person to touch a figure needs to know where it came from, and because a
 * rate that cannot be re-derived from its source is one nobody can defend
 * when a competitor disputes it.
 *
 * One thing went with that block and is worth knowing: Vercel bills active
 * CPU rather than wall-clock, so an agent idling on a model call costs a
 * fraction of the figure shown. It is still recorded in `caveat` below.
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
    // The closest competitor, and the one it would be most tempting to omit:
    // we beat it by 6%, against 10× and 20× further down. Leaving it out
    // would make the chart a better advertisement and a worse argument.
    name: "boat",
    perHour: 0.036,
    workings:
      "their published rate for the 4 vCPU / 8 GB size they call default — " +
      "a list price rather than a computed one",
    source: "https://docs.boat.dev/pricing",
  },
  {
    name: "exe.dev",
    perHour: 0.21,
    workings:
      "$0.105/h per pool, and a pool is 2 vCPU / 4 GiB — so the reference " +
      "size is two of them",
    source: "https://exe.dev/pricing",
  },
  {
    name: "Freestyle",
    perHour: 0.2645,
    workings: "$0.04032/vCPU-h × 4 + $0.0129/GB-h × 8",
    source: "https://www.freestyle.sh/pricing",
  },
  {
    name: "E2B",
    perHour: 0.3312,
    workings: "$0.000014/vCPU-s × 4 × 3600 + $0.0000045/GiB-s × 8 × 3600",
    source: "https://e2b.dev/pricing",
  },
  {
    name: "Blaxel",
    perHour: 0.3312,
    workings:
      "$0.0000115/GB-s × 8 × 3600 — Blaxel publishes no separate vCPU rate, " +
      "because CPU scales with the memory you allocate",
    source: "https://www.blaxel.ai/pricing",
  },
  {
    name: "Cloudflare",
    perHour: 0.36,
    workings: "$0.000020/vCPU-s × 4 × 3600 + $0.0000025/GiB-s × 8 × 3600",
    source: "https://developers.cloudflare.com/containers/pricing/",
  },
  {
    name: "AWS AgentCore",
    perHour: 0.4336,
    workings:
      "$0.0895/vCPU-h × 4 + $0.00945/GB-h × 8, at the Code Interpreter rate",
    source: "https://aws.amazon.com/bedrock/agentcore/pricing/",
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
