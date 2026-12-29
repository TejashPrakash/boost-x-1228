// Copies POSTS.json to the output folder for the make.fun boost bounty.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath: string = join(botDir, 'POSTS.json');
const destPath: string = join(outputDir, 'POSTS.json');

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destPath);
  process.exit(0);
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Failed to copy POSTS.json: ${message}\n`);
  process.exit(1);
}
