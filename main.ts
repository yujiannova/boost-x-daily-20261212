// Boost X daily entry for 2026-12-12 round.
// The entry itself is the four quote posts listed in POSTS.json;
// this program simply hands that list to the grader's output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postsPath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8")) as {
  posts?: unknown;
};

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
if (parsed.posts.length > 4) {
  throw new Error("POSTS.json may list at most four posts");
}
const seen = new Set<string>();
for (const post of parsed.posts) {
  if (
    typeof post !== "string" ||
    !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)
  ) {
    throw new Error(`unexpected post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
