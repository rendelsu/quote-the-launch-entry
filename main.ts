// Quote the Launch entry: this program only copies POST.json from the
// entry repository into the output directory. The bounty gate reads the
// X post URL from that file and verifies the live post itself; no network
// access, parsing, or validation happens here.
import fs from "fs";
import path from "path";

process.umask(0o022);

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAME = "POST.json";

function copyEntryFile(sourceDir, targetDir) {
  const source = path.join(sourceDir, FILE_NAME);
  const target = path.join(targetDir, FILE_NAME);
  fs.mkdirSync(targetDir, { recursive: true, mode: 0o755 });
  fs.copyFileSync(source, target);
  fs.chmodSync(target, 0o644);
}

try {
  copyEntryFile(botDir, outDir);
} catch (error) {
  console.error(`failed to copy POST.json: ${error.message}`);
  process.exit(1);
}
