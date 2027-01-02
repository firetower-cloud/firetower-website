/**
 * The application repository's README header, rendered from this repository's
 * tagline, font and mark.
 *
 * It exists because the header is a *picture of the tagline*. When the tagline
 * changed, every text copy of it was a grep away and this one was not — the
 * README went on showing "Run AI coding teams on your own infrastructure,
 * 24/7." in two PNGs that nothing in either repository pointed at.
 *
 * Cross-repository by path argument, the way `check:app-links` already is:
 *
 *   node scripts/make-readme-header.mjs [outputDir]
 *
 * Defaults to `../firetower/.github/assets`, which is where a Firetower
 * workspace checks the application out beside this.
 *
 * Satori reads `{ type, props }` directly, so these are plain objects rather
 * than JSX — this file is `.mjs` like every other script here, and adding a
 * transform step for one image is not worth it.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { ImageResponse } from "next/og.js";
import { TAGLINE } from "../app/_lib/site.ts";

/** 1280 × 500, matching what the README has always shipped. */
const SIZE = { width: 1280, height: 500 };

/**
 * The type is `og.tsx`'s, deliberately: 72px at -0.042em over DM Sans 500 is
 * what every social card this site publishes already uses, so the README
 * header and the share images are one treatment rather than two guesses.
 */
const TRACKING = -3;

/**
 * Not `SUMMARY` or `META_DESCRIPTION`: both are written for a search result
 * and are far too long for a line under a 72px headline. This is the one
 * string here that is not imported, and it says the thing the headline
 * deliberately leaves implicit.
 */
const SUPPORT = "Cloud sandboxes or your own infrastructure. Built for enterprise.";

const THEMES = [
  { file: "header-light.png", bg: "#F8F8F7", ink: "#111110", muted: "#5C5B58" },
  { file: "header-dark.png", bg: "#161615", ink: "#F0F0EC", muted: "#AAA8A1" },
];

const el = (type, style, children) => ({ type, props: { style, children } });

async function render(dir, { file, bg, ink, muted }) {
  const font = readFileSync("app/_lib/fonts/dm-sans.ttf");
  // The mark ships as near-black; recolour it for the dark header rather than
  // keeping a second file that can drift from the first.
  const symbol = readFileSync("public/brand/symbol.svg", "utf8").replaceAll(
    "#111110",
    ink,
  );
  const image = new ImageResponse(
    el(
      "div",
      {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: bg,
        color: ink,
        padding: "48px 64px 40px",
        fontFamily: "DM Sans",
      },
      [
        el("div", { display: "flex", alignItems: "center", gap: 18 }, [
          {
            type: "img",
            props: {
              src: `data:image/svg+xml;base64,${Buffer.from(symbol).toString("base64")}`,
              width: 38,
              height: 48,
              alt: "",
            },
          },
          el("div", { fontSize: 34, fontWeight: 600, letterSpacing: -1 }, "Firetower"),
        ]),
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
            paddingBottom: 14,
          },
          [
            el(
              "div",
              {
                fontSize: 72,
                fontWeight: 500,
                lineHeight: 1.04,
                letterSpacing: TRACKING,
                maxWidth: 1120,
              },
              TAGLINE,
            ),
            el("div", { marginTop: 28, fontSize: 24, color: muted, maxWidth: 860 }, SUPPORT),
          ],
        ),
        el("div", { fontSize: 18, color: muted, display: "flex" }, "usefiretower.com"),
      ],
    ),
    { ...SIZE, fonts: [{ name: "DM Sans", data: font, weight: 500, style: "normal" }] },
  );
  const out = `${dir}/${file}`;
  writeFileSync(out, Buffer.from(await image.arrayBuffer()));
  console.log(`${out}  ${SIZE.width}×${SIZE.height}`);
}

const dir = process.argv[2] ?? "../firetower/.github/assets";
if (!existsSync(dir)) {
  console.error(`No such directory: ${dir}`);
  console.error("Pass the application repository's .github/assets path.");
  process.exit(1);
}
for (const theme of THEMES) await render(dir, theme);
console.log(`\nHeadline: ${TAGLINE}`);
