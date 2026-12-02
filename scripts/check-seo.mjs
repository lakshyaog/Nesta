// Post-build check: every prerendered page needs title, description,
// canonical and JSON-LD. Run after `next build`.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = ".next/server/app";
if (!existsSync(root)) {
  console.error("No build output. Run `npm run build` first.");
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    // skip error pages and the dynamic-route shell ([slug].html)
    return e.name.endsWith(".html") && !/^[_[]/.test(e.name) ? [p] : [];
  });
}

const checks = [
  ["title", /<title>[^<]{10,70}<\/title>/],
  ["meta description", /<meta name="description" content="[^"]{50,170}"/],
  ["canonical", /<link rel="canonical" href="https:\/\/[^"]+"/],
  ["og:title", /<meta property="og:title"/],
  ["JSON-LD", /<script type="application\/ld\+json"/],
  ["single h1", null],
];

let failed = 0;
for (const file of htmlFiles(root)) {
  const html = readFileSync(file, "utf8");
  const problems = checks
    .filter(([name, re]) =>
      name === "single h1"
        ? (html.match(/<h1[\s>]/g) ?? []).length !== 1
        : !re.test(html),
    )
    .map(([name]) => name);
  const page = file.slice(root.length);
  if (problems.length) {
    failed++;
    console.error(`FAIL ${page}: ${problems.join(", ")}`);
  } else {
    console.log(`ok   ${page}`);
  }
}
process.exit(failed ? 1 : 0);
