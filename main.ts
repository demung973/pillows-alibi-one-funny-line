// Pillow courtroom alibi entry, Node 22, no dependencies.
// The joke: softness as a legal defense against three alarms.
// Deterministic output, identical on every run.
import { mkdirSync as ensureDir, writeFileSync as putFile } from 'node:fs';
import { resolve } from 'node:path';

const alibi =
  "In my defense, Your Honor, I am 90% feathers and bad decisions; he set three alarms, and I simply out-softened all of them.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(targetDir, { recursive: true });
putFile(resolve(targetDir, 'entry.txt'), alibi + '\n', 'utf8');
process.stdout.write(alibi + '\n');
