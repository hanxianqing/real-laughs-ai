// One Line, Real Laughs: daily life with AI assistants, in a single line.
import { mkdirSync as mkdir, writeFileSync as write } from "node:fs";

const punchline =
  "My AI assistant drafted my apology, proofread my excuse, then billed me for the emotional labour of both.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (punchline.length < 1 || punchline.length > 140 || punchline.trim().length === 0) {
  throw new Error(`one-liner must be 1-140 characters, got ${punchline.length}`);
}
mkdir(dir, { recursive: true });
// Exactly one line in the file: the punchline, with nothing after it.
write(dir + "/entry.txt", punchline, "utf8");
