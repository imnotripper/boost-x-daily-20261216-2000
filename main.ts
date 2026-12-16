// Courier for the 20261216-2000 Boost-x entry.
//
// POSTS.json names the four quote posts; grading reads that file from
// the repository, so this program only proves the manifest is sane
// and mirrors it into the output directory unchanged.
//
// Try it: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const manifest = join(sourceDir, "POSTS.json");

type Manifest = { posts: unknown };

const raw = readFileSync(manifest, "utf8");
const data = JSON.parse(raw) as Manifest;

if (!Array.isArray(data.posts)) {
  throw new Error("manifest needs a posts array");
}
if (data.posts.length === 0 || data.posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, saw ${data.posts.length}`);
}

const pattern = /^https:\/\/(x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d{18,19})$/;
const handles = new Set<string>();
const unique = new Set<string>();

for (const item of data.posts) {
  if (typeof item !== "string") throw new Error("post entries must be strings");
  const hit = pattern.exec(item);
  if (!hit) throw new Error(`unrecognised post address: ${item}`);
  handles.add(hit[2].toLowerCase());
  if (unique.has(item)) throw new Error(`repeated post: ${item}`);
  unique.add(item);
}

if (handles.has("makefunai")) {
  throw new Error("the pool account cannot enter its own posts");
}
if (handles.size !== 1) {
  throw new Error(`posts span ${handles.size} accounts, expected one`);
}

// Ids must also be distinct even if the same post is written with the
// twitter.com alias, and they should read oldest-first like the pool.
const ids = [...unique].map((item) => pattern.exec(item)![3]);
if (new Set(ids).size !== ids.length) {
  throw new Error("repeated post id under a different host alias");
}
const sorted = [...ids].sort((a, b) => (BigInt(a) < BigInt(b) ? -1 : 1));
if (ids.join() !== sorted.join()) {
  throw new Error("posts should be listed oldest first");
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(manifest, join(targetDir, "POSTS.json"));
const [handle] = [...handles];
console.log(
  `manifest accepted: ${unique.size} quote post(s) by @${handle} mirrored (${ids.join(", ")})`,
);
