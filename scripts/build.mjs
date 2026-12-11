// Build: public/ -> dist/
// - one minified CSS file (all base styles + self-hosted fonts), one deferred minified JS file
// - content-hashed names so they can be cached for a year
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { transformSync } from "esbuild";

const SRC = "public", OUT = "dist";
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);
const build = process.env.GITHUB_SHA || hash(String(Date.now()));

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
mkdirSync(`${OUT}/fonts`, { recursive: true });

let html = readFileSync(`${SRC}/index.html`, "utf8");

// ---- fonts (self-hosted, same origin, no render-blocking third-party CSS)
const F = [
  ["Heebo", "@fontsource-variable/heebo/files/heebo-hebrew-wght-normal.woff2", "U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F"],
  ["Heebo", "@fontsource-variable/heebo/files/heebo-latin-wght-normal.woff2", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"],
  ["Noto Sans Arabic", "@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wght-normal.woff2", "U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC"],
];
let fontCss = "";
const fontFiles = [];
for (const [family, path, range] of F) {
  const buf = readFileSync(`node_modules/${path}`);
  const name = `${path.split("/").pop().replace(".woff2", "")}.${hash(buf)}.woff2`;
  writeFileSync(`${OUT}/fonts/${name}`, buf);
  fontFiles.push(name);
  fontCss += `@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:100 900;src:url(../fonts/${name}) format("woff2");unicode-range:${range}}`;
}
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, "").replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, "");

// ---- CSS: local stylesheets, bundled in two groups around the swappable personality theme
//      (keeps the original cascade order: base < theme < later overrides)
const pIdx = html.indexOf('id="personality-style"');
const cssLinks = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)">\s*/g)];
mkdirSync(`${OUT}/css`, { recursive: true });
const groups = [cssLinks.filter((m) => m.index < pIdx), cssLinks.filter((m) => m.index > pIdx)];
const cssNames = groups.map((g, gi) => {
  if (!g.length) return null;
  let css = gi === 0 ? fontCss : "";
  for (const m of g) css += "\n" + readFileSync(`${SRC}/${m[1]}`, "utf8");
  const min = transformSync(css, { loader: "css", minify: true, charset: "utf8" }).code;
  const name = `app${gi ? "-late" : ""}.${hash(min)}.css`;
  writeFileSync(`${OUT}/css/${name}`, min);
  return name;
});
groups.forEach((g, gi) => g.forEach((m, i) => { html = html.replace(m[0], i === 0 && cssNames[gi] ? `<link rel="stylesheet" href="css/${cssNames[gi]}">\n` : ""); }));
const cssName = cssNames.filter(Boolean).join(", ");
const cssMin = { length: groups.flat().length + " files" };
html = html.replace('href="themes/professional.css"', `href="themes/professional.css?v=${build}"`);
html = html.replace("</title>", `</title>\n<link rel="preload" href="fonts/${fontFiles[0]}" as="font" type="font/woff2" crossorigin>`);

// ---- JS: all classic scripts, in document order, as one deferred file
const scripts = [...html.matchAll(/<script src="([^"]+\.js)"><\/script>\s*/g)];
const js = scripts.map((m) => readFileSync(`${SRC}/${m[1]}`, "utf8")).join("\n;\n");
const jsMin = transformSync(js, { loader: "js", minify: true, target: "es2020", charset: "utf8" }).code;
const jsName = `app.${hash(jsMin)}.js`;
mkdirSync(`${OUT}/js`, { recursive: true });
writeFileSync(`${OUT}/js/${jsName}`, jsMin);
scripts.forEach((m, i) => { html = html.replace(m[0], i === 0 ? `<script defer src="js/${jsName}"></script>\n` : ""); });

// ---- firebase module (minified, hashed)
const fb = transformSync(readFileSync(`${SRC}/firebase.js`, "utf8"), { loader: "js", format: "esm", minify: true, target: "es2020", charset: "utf8" }).code;
const fbName = `firebase.${hash(fb)}.js`;
writeFileSync(`${OUT}/js/${fbName}`, fb);
html = html.replace('<script type="module" src="firebase.js"></script>', `<script type="module" src="js/${fbName}"></script>`);

html = html.replace("</head>", `<meta name="er-build" content="${build}">\n</head>`);
writeFileSync(`${OUT}/index.html`, html);

// remove sources that now live inside the bundles
for (const p of ["src", "styles", "firebase.js"]) rmSync(`${OUT}/${p}`, { recursive: true, force: true });
console.log(`built css: ${cssName} · js: ${jsName} (${jsMin.length} B) · ${fbName}`);
