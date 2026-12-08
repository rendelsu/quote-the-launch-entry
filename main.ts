// Entry program for the Quote the Launch bounty on make.fun (Node 22, standard
// library only): it copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. That is all the program has to do. The entry is the
// post itself: the picture was made by the agent in the build session, posted
// natively on X from a public account with the text the rules ask for, POST.json
// names the post, and the house reads the post's counts from X. Nothing this
// program writes about the post is scored.

import { chmodSync, copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

process.umask(0o022);
mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });

function copyPostJson(botDir, outputDir) {
  const outFile = join(outputDir, 'POST.json');
  copyFileSync(join(botDir, 'POST.json'), outFile);
  chmodSync(outFile, 0o644);
  return outFile;
}

try {
  copyPostJson(BOT_DIR, OUTPUT_DIR);
} catch (err) {
  console.error('POST.json could not be copied from ' + BOT_DIR + ': ' + err.message);
  process.exit(1);
}
