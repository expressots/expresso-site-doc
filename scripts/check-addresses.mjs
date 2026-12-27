/**
 * Check that no address of a published site is dead in a new build.
 *
 *   node scripts/check-addresses.mjs <old build> <new build> [checkout of expressots/expressots]
 *
 * <old build> is the `build` folder of the site as it is published today: every
 * address of its sitemap, and every other page of it, has to lead to a page of
 * <new build>, directly or through redirects. With a checkout of the framework,
 * the addresses its files link to are checked too, with their anchors.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SITE = "https://doc.expresso-ts.com";
const [oldBuild, newBuild, framework] = process.argv.slice(2);
if (!oldBuild || !newBuild) {
  console.error("Usage: node scripts/check-addresses.mjs <old build> <new build> [framework checkout]");
  process.exit(2);
}

/** The file that GitHub Pages serves for an address, or undefined. */
function fileOf(build, address) {
  const clean = decodeURIComponent(address);
  const candidates = clean.endsWith("/")
    ? [`${clean}index.html`]
    : [clean, `${clean}.html`, `${clean}/index.html`];
  return candidates
    .map((one) => path.join(build, one))
    .find((file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile());
}

/** Follow the redirect pages of @docusaurus/plugin-client-redirects. */
function resolve(build, address) {
  const seen = [];
  for (let at = address; ; ) {
    if (seen.includes(at)) return { error: `redirects in a circle: ${[...seen, at].join(" -> ")}` };
    seen.push(at);
    const file = fileOf(build, at);
    if (!file) return { error: seen.length > 1 ? `redirects to ${at}, which is no page` : "no page" };
    const html = file.endsWith(".html") ? fs.readFileSync(file, "utf8") : "";
    const next = html.match(/<meta http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
    if (!next) return { address: at, html, redirected: seen.length > 1 };
    at = next.replace(SITE, "");
  }
}

const idsOf = (html) => new Set([...html.matchAll(/\sid=(?:"([^"]+)"|([^\s>]+))/g)].map((m) => m[1] ?? m[2]));

const problems = [];
let redirected = 0;
function check(address, anchor, from) {
  const page = resolve(newBuild, address);
  const name = `${address}${anchor ? `#${anchor}` : ""}`;
  if (page.error) problems.push(`${name} (${from}): ${page.error}`);
  else if (anchor && !idsOf(page.html).has(anchor)) problems.push(`${name} (${from}): ${page.address} has no such anchor`);
  else if (page.redirected) redirected++;
}

const published = new Set(
  [...fs.readFileSync(path.join(oldBuild, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  ),
);
const inSitemap = published.size;
// The sitemap leaves out 3.0.0 and 2.0.0, and the files for agents.
for (const entry of fs.readdirSync(oldBuild, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(html|txt)$/.test(entry.name)) continue;
  const file = path.relative(oldBuild, path.join(entry.parentPath ?? entry.path, entry.name));
  if (file.startsWith("assets")) continue; // hashed files, new in every build
  published.add(`/${file.split(path.sep).join("/").replace(/(^|\/)index\.html$|\.html$/, "$1")}`);
}
if (inSitemap === 0) problems.push("the sitemap of the old build is empty");
for (const address of published) check(address, undefined, "published");
console.log(`${published.size} published addresses, ${inSitemap} of them in the sitemap`);

if (framework) {
  const text = execFileSync("git", ["grep", "-hoE", "doc\\.expresso-ts\\.com/[^][ )\"'`>,;|\\\\]*"], {
    cwd: framework,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const links = new Set(text.split("\n").filter(Boolean));
  let count = 0;
  for (const link of links) {
    const url = link.replace(/^doc\.expresso-ts\.com/, "").replace(/[.:]+$/, "").replace(/\*+$/, "");
    const [address, anchor] = url.split("#");
    if (/[<$…]/.test(address)) continue; // a pattern in a text, such as /docs/errors/<name>
    if (address.endsWith("/") && !fileOf(oldBuild, address)) continue; // a prefix in code, not a link
    count++;
    if (!anchor || !/[<$]/.test(anchor)) {
      check(address, anchor, "framework");
      continue;
    }
    // `#<rule>`: every heading of today's page can be meant.
    const today = resolve(oldBuild, address);
    if (today.error) problems.push(`${url} (framework): not in the old build`);
    else
      for (const [, id] of today.html.matchAll(/<h[2-6][^>]*\sid=(?:"([^"]+)"|[^\s>]+)/g))
        if (id) check(address, id, "framework");
        else problems.push(`${url} (framework): cannot read the anchors of the old page`);
  }
  console.log(`${count} addresses in the framework's repository`);
}

console.log(`${redirected} checks went through a redirect`);
if (problems.length > 0) {
  console.error(`\n${problems.length} dead:\n${problems.map((one) => `  ${one}`).join("\n")}`);
  process.exit(1);
}
console.log("No dead addresses.");
