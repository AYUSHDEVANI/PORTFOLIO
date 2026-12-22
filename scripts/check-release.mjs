import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(".next/server/app/" + path, "utf8");
const home = read("index.html");
const origin = home
  .match(/rel="canonical" href="([^"]+)"/)?.[1]
  ?.replace(/\/$/, "");
assert(
  origin?.startsWith("https://") && home.includes('content="index, follow"'),
  "Set SITE_URL to your public HTTPS origin before a release build. Use npm run build for local previews.",
);
const robots = read("robots.txt.body");
assert(
  robots.includes("Allow: /") &&
    robots.includes("Sitemap: " + origin + "/sitemap.xml"),
);
const sitemap = read("sitemap.xml.body");
for (const [path, html] of [
  ["/", home],
  ["/film", read("film.html")],
]) {
  assert(sitemap.includes("<loc>" + origin + path + "</loc>"));
  assert(
    html.includes(
      'rel="canonical" href="' + origin + (path === "/" ? "" : path) + '"',
    ),
  );
  assert(html.includes('property="og:image" content="' + origin + '/share"'));
  assert(html.includes('name="twitter:card" content="summary_large_image"'));
}
const profile = JSON.parse(
  home.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
);
assert.equal(profile.mainEntity.name, "Ayush Devani");
assert.equal(profile.mentions.length, 4);
const image = readFileSync(".next/server/app/share.body");
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
assert(
  readFileSync("public/Ayush-Devani.pdf").toString("ascii", 0, 5) === "%PDF-",
);
console.log("Release checks passed for", origin);
