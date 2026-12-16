// Turn the Next static export (out/) into a self-contained multi-page bundle:
// relative paths, no Next runtime, one shared CSS file, fonts, images and site.js.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] || "out");
const DEST = path.resolve(process.argv[3] || "artifact");
if (fs.existsSync(DEST)) { console.error("destination exists, pick a new folder:", DEST); process.exit(1); }
fs.mkdirSync(path.join(DEST, "fonts"), { recursive: true });

const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!["_next", "_not-found", "sites", "images", "videos", "seo"].includes(e.name)) walk(p); }
    else if (e.name.endsWith(".html") && !["404.html", "_not-found.html"].includes(e.name)) pages.push(path.relative(OUT, p));
  }
})(OUT);

// One stylesheet for all pages
const cssHrefs = new Set();
for (const rel of pages) for (const m of fs.readFileSync(path.join(OUT, rel), "utf8").matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g)) cssHrefs.add(m[1]);
let css = "";
for (const href of cssHrefs) {
  const file = path.join(OUT, href.replace(/^\//, ""));
  let c = fs.readFileSync(file, "utf8");
  c = c.replace(/url\(\.\.\/media\/([^)]+)\)/g, (_, f) => {
    if (f.endsWith(".woff2")) fs.copyFileSync(path.join(path.dirname(file), "..", "media", f), path.join(DEST, "fonts", f));
    return `url(./fonts/${f})`;
  });
  c = c.replace(/,\s*url\(\.\/fonts\/[^)]+\.woff\)\s*format\("woff"\)/g, "");
  css += c + "\n";
}
fs.writeFileSync(path.join(DEST, "style.css"), css);

function localUrl(u, prefix) {
  const [p, hash = ""] = u.split("#");
  const h = hash ? "#" + hash : "";
  if (p === "" || p === "/") return prefix + "index.html" + h;
  const clean = p.replace(/^\//, "").replace(/\/$/, "");
  return prefix + (path.extname(clean) ? clean : clean + ".html") + h;
}

for (const rel of pages) {
  const depth = rel.split(path.sep).length - 1;
  const prefix = depth ? "../".repeat(depth) : "./";
  let html = fs.readFileSync(path.join(OUT, rel), "utf8");
  html = html
    .replace(/<script\b[^>]*src="\/sites\/cmsb\/site\.js"[^>]*><\/script>/, "@@SITEJS@@")
    .replace(/<script\b[\s\S]*?<\/script>/g, "")
    .replace(/<link rel="stylesheet"[^>]*>/g, "")
    .replace(/<link rel="(preconnect|preload|icon|modulepreload)"[^>]*>/g, "")
    .replace(/<meta name="next-size-adjust"[^>]*>/g, "")
    .replace("</head>", `<link rel="stylesheet" href="${prefix}style.css"/></head>`)
    .replace("@@SITEJS@@", `<script src="${prefix}sites/cmsb/site.js" defer=""></script>`)
    .replace(/(src|href)="(\/[^"\/][^"]*|\/)"/g, (_, a, u) => `${a}="${localUrl(u, prefix)}"`);
  fs.mkdirSync(path.dirname(path.join(DEST, rel)), { recursive: true });
  fs.writeFileSync(path.join(DEST, rel), html);
  const left = html.match(/(src|href)="\/(?!\/)[^"]*"/g);
  if (left) console.log(rel, "absolute paths left:", left);
}
fs.cpSync(path.join(OUT, "sites"), path.join(DEST, "sites"), { recursive: true });
console.log("bundle:", DEST, "pages:", pages.join(", "));
