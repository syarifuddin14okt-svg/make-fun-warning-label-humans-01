// warning-label-humans-01 — make.fun entry for
// "The Most Honest Warning Label for Humans"
// (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6).
//
// Writes one brutally honest warning label for humans to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// DRAFT line (v1): a straight product-style warning — caffeine,
// overconfidence, and opinions formed in seconds, with the internet
// argument as the side effect. It reads like a label, but the sting
// is still soft; see the revision below.
//
// REVISED line (v2, final): cut the filler ("Do not shake") and the
// wordy opener, tightened to "Human inside", and moved the punch from
// the argument itself to the overconfidence behind it — being
// "absolutely certain about it" is the honest warning. Shorter,
// sharper, and the label format now carries the joke instead of
// decorating it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Human inside. Runs on caffeine and opinions formed in under three seconds. Side effects include arguing with strangers online — and being absolutely certain about it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
