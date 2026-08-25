// Rewrite every remote image URL in the source tree to its local /images/... path.
// Run from repo root: node scripts/rewrite-image-urls.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const IMG_DIR = path.join(ROOT, "public", "images");

const showcaseIds = new Set(
  fs.readdirSync(path.join(IMG_DIR, "showcase")).map((f) => f.replace(/\.jpg$/, "")),
);
const homeIds = new Set(
  fs.readdirSync(path.join(IMG_DIR, "home")).map((f) => f.replace(/\.jpg$/, "")),
);
const tunnelIds = new Set(
  fs.readdirSync(path.join(IMG_DIR, "tunnel")).map((f) => f.replace(/\.jpg$/, "")),
);

const unsplashRe =
  /https:\/\/images\.unsplash\.com\/(photo-[a-z0-9-]+)(\?[^"'\s]*)?/g;
const tunnelRe =
  /https:\/\/imagedelivery\.net\/IEUjvl3YUlxY-MrTpOAWDQ\/([a-f0-9-]+)\/[^"'\s]*/g;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === ".git") continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?|css)$/.test(name)) out.push(p);
  }
  return out;
}

const files = walk(ROOT);
let touched = 0;
let replaced = 0;

for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  let next = original;

  next = next.replace(unsplashRe, (match, id) => {
    if (showcaseIds.has(id)) {
      replaced++;
      return `/images/showcase/${id}.jpg`;
    }
    if (homeIds.has(id)) {
      replaced++;
      return `/images/home/${id}.jpg`;
    }
    return match;
  });

  next = next.replace(tunnelRe, (match, id) => {
    if (tunnelIds.has(id)) {
      replaced++;
      return `/images/tunnel/${id}.jpg`;
    }
    return match;
  });

  if (next !== original) {
    fs.writeFileSync(file, next, "utf8");
    touched++;
    console.log("edited", path.relative(ROOT, file));
  }
}

console.log(`\ndone: ${replaced} URL(s) rewritten across ${touched} file(s)`);
