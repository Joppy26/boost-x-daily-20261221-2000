// Boost X entry: copies POSTS.json to the output directory (Node 22, stdlib only).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
