// The Pillow's Alibi: One Funny Line (Node 22, standard library only).
// Writes the one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader). Deterministic: every run writes identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "In my defense, Your Honor, I am 90% feathers and bad decisions; he set three alarms, and I simply out-softened all of them.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
