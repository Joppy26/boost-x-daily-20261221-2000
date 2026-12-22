// Boost X entry: validates POSTS.json and copies it to the output directory.
// Node 22, standard library only. The four URLs are the entry: each is a
// quote post from @0xJoppy answering a different @makefunai pool post.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error('POSTS.json must hold exactly 4 post URLs');
}
const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/0xJoppy\/status\/\d+$/.test(post)) {
    throw new Error(`not an @0xJoppy status URL: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post URL: ${post}`);
  seen.add(post);
}

// Keep the list in posting order: status ids rise with time, so a sorted
// list is the chronological one the README describes.
const ids = data.posts.map((post) => BigInt((post as string).split('/').at(-1) as string));
for (let i = 1; i < ids.length; i++) {
  if (ids[i] <= ids[i - 1]) throw new Error('POSTS.json must be in chronological order');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`wrote ${data.posts.length} post URLs to ${join(outputDir, 'POSTS.json')}`);
