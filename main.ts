// One-Star Reviews of Planet Earth — make.fun entry.
// Writes our one-line, one-star review of Planet Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "One star. Stunning views, but the landlord never answers maintenance requests, the heating fails every winter, and checkout costs your life.";

const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(): void {
  if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 159) {
    throw new Error(
      `Entry must be 1-159 characters, got ${ENTRY_LINE.length}.`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
}

writeEntry();
