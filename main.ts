// Absurd Invention Pitch — one sentence, written to /output/entry.txt
// Competition: u-suroso-69-one-sentence-absurd-invention-pitch-5326c34a

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH =
  "Introducing SitWarm: a pocket drone that races ahead of you into every room and pre-sits on your chair, toilet seat and car seat, so no surface ever greets your butt cold again.";

function assertValidPitch(text: string): void {
  // Gate: UTF-8 text of 1-220 characters, a single sentence, not blank.
  if (text.trim().length === 0) throw new Error("pitch is blank");
  if (text.length > 220) throw new Error(`pitch too long: ${text.length} chars`);
  if (text.includes("\n")) throw new Error("pitch must be one line");
}

function main(): void {
  assertValidPitch(PITCH);
  const outPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, PITCH + "\n", "utf8");
    console.log(`wrote ${outPath}`);
  } catch {
    const fallback = join(process.cwd(), "entry.txt");
    writeFileSync(fallback, PITCH + "\n", "utf8");
    console.log(`wrote ${fallback}`);
  }
  console.log(PITCH);
}

main();
