/**
 * sitemap.xml generatori.
 * Ishlatish:  npm run sitemap
 * Domen o'zgarsa — src/config/site.ts dagi `url` ni tahrirlang.
 */
import { readFileSync, writeFileSync } from "node:fs";

const siteSrc = readFileSync("src/config/site.ts", "utf8");
const BASE = (siteSrc.match(/url:\s*"([^"]+)"/)?.[1] ?? "").replace(/\/$/, "");
if (!BASE) throw new Error("site.ts dan `url` o'qilmadi");

const catalogSrc = readFileSync("src/data/catalog.ts", "utf8");

/** Faylni `categories` va `products` bloklariga ajratamiz */
function sliceBlock(src, startMarker, endMarker) {
  const from = src.indexOf(startMarker);
  if (from === -1) throw new Error(`"${startMarker}" topilmadi`);
  const to = endMarker ? src.indexOf(endMarker, from) : src.length;
  return src.slice(from, to === -1 ? src.length : to);
}

const slugsIn = (block) =>
  [...block.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const categorySlugs = slugsIn(
  sliceBlock(catalogSrc, "export const categories", "export const categoryBySlug"),
);
const productSlugs = slugsIn(
  sliceBlock(catalogSrc, "export const products", "export const productBySlug"),
);

const staticPaths = [
  ["/", "1.0", "daily"],
  ["/katalog", "0.9", "daily"],
  ["/aksiyalar", "0.8", "weekly"],
  ["/biz-haqimizda", "0.5", "monthly"],
  ["/yetkazib-berish", "0.6", "monthly"],
  ["/kontaktlar", "0.7", "monthly"],
];

const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...staticPaths.map(([loc, priority, changefreq]) => ({ loc, priority, changefreq })),
  ...categorySlugs.map((s) => ({
    loc: `/katalog/${s}`,
    priority: "0.8",
    changefreq: "weekly",
  })),
  ...productSlugs.map((s) => ({
    loc: `/mahsulot/${s}`,
    priority: "0.7",
    changefreq: "weekly",
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${BASE}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

writeFileSync("public/sitemap.xml", xml);
console.log(
  `sitemap.xml: ${urls.length} ta URL — ${staticPaths.length} statik, ${categorySlugs.length} kategoriya, ${productSlugs.length} mahsulot`,
);
