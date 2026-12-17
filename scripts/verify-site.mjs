import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve(process.cwd(), "dist");

if (!fs.existsSync(distDir)) {
  console.error("Error: dist/ directory not found. Run `npm run build` first.");
  process.exit(1);
}

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = collectHtmlFiles(distDir).sort();
if (htmlFiles.length === 0) {
  console.error("Error: No HTML files found in dist/.");
  process.exit(1);
}

const errors = [];
const warnings = [];

for (const file of htmlFiles) {
  const rel = "/" + path.relative(distDir, file);
  const html = fs.readFileSync(file, "utf8");
  const is404 = rel === "/404.html";

  // Check draft marker leak
  if (html.includes("[VERIFY")) {
    errors.push(`${rel}: contains leaked [VERIFY marker.`);
  }

  // Title check
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: missing or empty <title>.`);
  } else if (titleMatch[1].length > 62) {
    warnings.push(`${rel}: title length ${titleMatch[1].length} chars (>60): "${titleMatch[1]}"`);
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${rel}: missing or empty meta description.`);
  } else if (descMatch[1].length > 160) {
    warnings.push(`${rel}: meta description ${descMatch[1].length} chars (>160).`);
  }

  // Canonical
  if (!/<link\s+rel="canonical"\s+href="https:\/\/getgreenlit\.shop/i.test(html)) {
    errors.push(`${rel}: missing canonical link pointing to https://getgreenlit.shop.`);
  }

  // Single h1 & heading order
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
  const h1Count = headings.filter((lvl) => lvl === 1).length;
  if (h1Count !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}.`);
  }
  for (let i = 1; i < headings.length; i += 1) {
    if (headings[i] - headings[i - 1] > 1) {
      errors.push(`${rel}: heading level skips from h${headings[i - 1]} to h${headings[i]}.`);
    }
  }

  // Images: alt + width + height
  const imgTags = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const tag of imgTags) {
    const attrs = tag[1];
    if (!/\balt="[^"]+"/i.test(attrs) && !/\balt=""/i.test(attrs)) {
      errors.push(`${rel}: <img> missing alt attribute (${attrs.slice(0, 80)}).`);
    }
    if (!/\bwidth="/i.test(attrs) || !/\bheight="/i.test(attrs)) {
      errors.push(`${rel}: <img> missing width or height (${attrs.slice(0, 80)}).`);
    }
  }

  // Validate JSON-LD scripts
  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!is404 && ldBlocks.length === 0) {
    errors.push(`${rel}: no JSON-LD structured data found.`);
  }
  for (const block of ldBlocks) {
    try {
      JSON.parse(block[1]);
    } catch (err) {
      errors.push(`${rel}: invalid JSON-LD JSON: ${err.message}`);
    }
  }

  // Internal link and asset check
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map((m) => m[1]);
  for (const ref of refs) {
    if (
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("#") ||
      ref.startsWith("data:")
    ) {
      continue;
    }
    const cleanPath = ref.split("#")[0].split("?")[0];
    if (!cleanPath.startsWith("/")) continue;

    const candidateDirect = path.join(distDir, cleanPath);
    const candidateIndex = path.join(distDir, cleanPath, "index.html");
    const exists =
      (fs.existsSync(candidateDirect) && fs.statSync(candidateDirect).isFile()) ||
      (fs.existsSync(candidateIndex) && fs.statSync(candidateIndex).isFile());

    if (!exists) {
      errors.push(`${rel}: broken internal reference -> ${ref}`);
    }
  }

  // Guide word count check (>= 800 words)
  if (/^\/guides\/[^/]+\/index\.html$/.test(rel) && rel !== "/guides/index.html") {
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const bodyHtml = mainMatch ? mainMatch[1] : html;
    const textOnly = bodyHtml
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&[a-z0-9#]+;/gi, " ");
    const words = textOnly.trim().split(/\s+/).filter(Boolean);
    if (words.length < 800) {
      errors.push(`${rel}: guide word count is ${words.length} (< 800 required).`);
    } else {
      console.log(`  Guide OK: ${rel} (${words.length} words)`);
    }
  }
}

// Check sitemap and robots exist
if (!fs.existsSync(path.join(distDir, "robots.txt"))) {
  errors.push("/robots.txt missing in dist/");
}
const sitemapPath = path.join(distDir, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  errors.push("/sitemap.xml missing in dist/");
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  if (!sitemapXml.includes("<urlset") || !sitemapXml.includes("</urlset>")) {
    errors.push("/sitemap.xml is missing valid <urlset> wrapper.");
  }
  for (const file of htmlFiles) {
    const rel = "/" + path.relative(distDir, file);
    if (rel === "/404.html") continue;
    const expectedRoute = rel.replace(/\/index\.html$/, "/");
    const expectedUrl = `https://getgreenlit.shop${expectedRoute}`;
    if (!sitemapXml.includes(`<loc>${expectedUrl}</loc>`)) {
      errors.push(`/sitemap.xml is missing ${expectedUrl}`);
    }
  }
}
if (!fs.existsSync(path.join(distDir, "404.html"))) {
  errors.push("/404.html missing in dist/");
}

console.log(`Checked ${htmlFiles.length} HTML pages in dist/.`);
for (const w of warnings) console.warn(`WARNING: ${w}`);

if (errors.length > 0) {
  for (const e of errors) console.error(`ERROR: ${e}`);
  process.exit(1);
}

console.log("All HTML, internal links, metadata, headings, image attributes, and JSON-LD checks passed.");
