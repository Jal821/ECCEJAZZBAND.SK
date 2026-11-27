// Runs after `vite build`. GitHub Pages has no SPA fallback, so this writes a
// real HTML file for each language route (with its own lang, title,
// description and canonical URL) plus a 404.html fallback for unknown paths.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const SITE = "https://eccejazzband.sk";
const base = readFileSync(join(DIST, "index.html"), "utf8");

const variants = {
  en: {
    path: "/en/",
    locale: "en_US",
    title: "Ecce Jazz Band — Slovak jazz with the soul of the mountains",
    description:
      "Ecce Jazz Band — original compositions by Pavol Bodnár blending North and South American jazz with Slovak melodies.",
  },
  de: {
    path: "/de/",
    locale: "de_DE",
    title: "Ecce Jazz Band — slowakischer Jazz mit der Seele der Berge",
    description:
      "Ecce Jazz Band — Eigenkompositionen von Pavol Bodnár, die nord- und südamerikanischen Jazz mit slowakischer Melodik verbinden.",
  },
};

const replaceOnce = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`postbuild: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
};

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

for (const [lang, v] of Object.entries(variants)) {
  const url = SITE + v.path;
  const title = escapeAttr(v.title);
  const desc = escapeAttr(v.description);
  let html = base;
  html = replaceOnce(html, /<html lang="sk">/, `<html lang="${lang}">`, "html lang");
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, "title");
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*/, `$1${desc}`, "description");
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`, "canonical");
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`, "og:url");
  html = replaceOnce(html, /(<meta property="og:locale" content=")[^"]*/, `$1${v.locale}`, "og:locale");
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*/, `$1${title}`, "og:title");
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*/, `$1${desc}`, "og:description");
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${title}`, "twitter:title");
  html = replaceOnce(html, /(<meta name="twitter:description" content=")[^"]*/, `$1${desc}`, "twitter:description");
  mkdirSync(join(DIST, lang), { recursive: true });
  writeFileSync(join(DIST, lang, "index.html"), html);
}

// Fallback for unknown paths: the app renders its NotFound page. Not indexable.
const notFound = replaceOnce(
  base,
  /<meta name="author"[^>]*>/,
  (m) => `${m}\n    <meta name="robots" content="noindex" />`,
  "author meta",
);
writeFileSync(join(DIST, "404.html"), notFound);

console.log("postbuild: wrote dist/en/index.html, dist/de/index.html, dist/404.html");
