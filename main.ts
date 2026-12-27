// Boost X Daily — entrypoint validator for boost-x-daily-20261226-2000.
//
// The deliverable is POSTS.json: the four quote posts published from
// @kale_zyy for this bounty, each quoting its assigned original, tagged
// with the play code makefun-orbit-tuxedo-fern. The posts are already
// live; this file only verifies the record is complete and consistent.
// Nothing here posts, reposts or touches the network.
//
//   bun run main.ts      (or: node --experimental-strip-types main.ts)

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const postsPath: string = join(root, "POSTS.json");

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (!existsSync(postsPath)) fail("POSTS.json is missing");

interface PostsFile {
  posts: string[];
}

let data: PostsFile;
try {
  data = JSON.parse(readFileSync(postsPath, "utf8")) as PostsFile;
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

// The exact four published quote posts (each quoting its assigned
// original, tagged with the play code makefun-orbit-tuxedo-fern).
const expected: string[] = [
  "https://x.com/kale_zyy/status/2137037935052779568",
  "https://x.com/kale_zyy/status/2137038354898419888",
  "https://x.com/kale_zyy/status/2137038722000695350",
  "https://x.com/kale_zyy/status/2137039067875602885",
];

if (!Array.isArray(data.posts) || data.posts.length !== expected.length)
  fail(`expected ${expected.length} posts, found ${data.posts?.length ?? 0}`);

const seen = new Set<string>();
data.posts.forEach((post: string, i: number) => {
  if (typeof post !== "string")
    fail(`posts[${i}] is not a string naming a post`);
  if (post !== expected[i])
    fail(`posts[${i}] is ${post}, expected ${expected[i]}`);
  if (seen.has(post)) fail(`duplicate post ${post}`);
  seen.add(post);
});

console.log("Boost X Daily — validation OK");
console.log(`  bounty    : boost-x-daily-20261226-2000`);
console.log(`  account   : @kale_zyy`);
console.log(`  play code : makefun-orbit-tuxedo-fern`);
console.log(`  posts     : ${data.posts.length} quote posts recorded`);
for (const post of data.posts) console.log(`    ${post}`);
