import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Late Excuse — winning line from the funnel in FUNNEL.md.
// One sentence, 153 characters: a named kid, a real dollar paid, and the
// second twist is his own logic — the lemonade stand is a toll road now.
const entry: string =
  "Sorry I'm late — my neighbour's kid Leo sold me a lemonade, then charged me another dollar to leave his driveway because the stand was 'a toll road now'.";

// Gate guard: the sealed scorer accepts 1-160 characters, so fail loudly
// here rather than silently submitting an invalid entry. No trailing
// newline is written — every character of the budget belongs to the joke.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${entry.length}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
