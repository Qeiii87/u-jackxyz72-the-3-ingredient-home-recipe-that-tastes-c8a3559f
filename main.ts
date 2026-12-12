// The 3-Ingredient Home Recipe That Tastes Expensive
// A program that writes one line to /output/entry.txt: a
// 3-ingredient home recipe that tastes expensive — the three
// ingredients named, plus the one small trick that makes it
// taste like fine dining.
// The grader runs `node /bot/main.ts` with cwd `/`, so the
// output directory comes from MAKEFUN_OUTPUT_DIR ("/output"
// in the grader) and never from a relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line: cauliflower, feta, hot honey. The trick is twofold
// but reads as one move — roast the cauliflower until it is
// deeply caramelised (not just cooked), then finish with flaky
// salt, which is what makes a £2 plate taste like a £30 one.
// "Whip it with feta" keeps the feta as a silky base, and the
// hot honey brings the sweet heat a restaurant would charge
// extra for.
const LINE =
  "Roast cauliflower until deeply caramelised, whip it with feta, drizzle hot honey — finish with flaky salt and it tastes like a £30 small plate.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
