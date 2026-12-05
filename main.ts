// One Line, 2027: The Bold Bitcoin and AI Call — entry generator.
// Writes a single bold, checkable 2027 prediction to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The call and its limits live in one config object, so the prediction,
// its character cap and the output name are easy to audit together.
const forecastCall = {
  // One line, one call: Bitcoin back above $100,000 by June 2027.
  // The December quantum panic that halved it to $41,000 fades, and
  // the first AI agent fund buys the dip with real money.
  line:
    "Bitcoin reclaims $100,000 by June 2027: the quantum scare that halved it to $41,000 in December fades, and the first AI agent fund buys the dip with real money.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 180,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid call is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < forecastCall.minChars) return false;
  if (countChars(text) > forecastCall.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a trailing space would still be one line, but it reads as a second claim.
  // June 2027, $100,000: the call names the level and the month, so December can prove it wrong.
  return true;
}

async function buildCall(): Promise<string> {
  const line = forecastCall.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildCall();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, forecastCall.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
