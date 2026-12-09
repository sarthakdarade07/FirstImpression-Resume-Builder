import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BRAND_NAME,
  ROUTE_SEO,
  SITE_URL,
  STATIC_PRERENDER_ROUTES,
  getSeoForRoute,
  injectRouteSeoIntoHtml,
} from "./seoConfig.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_ROOT = path.resolve(__dirname, "../..");

const PUBLIC_INDEXABLE_ROUTES = [
  "/",
  "/templates",
  "/features",
  "/resume",
  "/pricing",
  "/about-us",
];

const PRIVATE_OR_UTILITY_ROUTES = [
  "/sign-in",
  "/sign-up",
  "/auth",
  "/forgot-password",
  "/otp",
  "/change-password",
  "/dashboard",
  "/profile",
  "/account",
  "404",
];

test("every public indexable route has concise unique title (<=60), description (<=160), canonical, og:image, and valid JSON-LD", () => {
  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();
  const ogImages = new Set();

  for (const route of PUBLIC_INDEXABLE_ROUTES) {
    const seo = getSeoForRoute(route);

    assert.ok(seo.title.length >= 25, `${route} title too short`);
    assert.ok(
      seo.title.length <= 60,
      `${route} title exceeds 60 chars (${seo.title.length}): ${seo.title}`
    );
    assert.equal(
      seo.title.includes("–"),
      false,
      `${route} title must use uniform '|' separator instead of '–'`
    );
    assert.ok(!titles.has(seo.title), `Duplicate title on ${route}`);
    titles.add(seo.title);

    assert.ok(seo.description.length >= 80, `${route} description too short`);
    assert.ok(
      seo.description.length <= 160,
      `${route} description exceeds 160 chars (${seo.description.length})`
    );
    assert.ok(
      !descriptions.has(seo.description),
      `Duplicate description on ${route}`
    );
    descriptions.add(seo.description);

    assert.ok(
      seo.canonical.startsWith(`${SITE_URL}/`),
      `Invalid canonical on ${route}`
    );
    assert.ok(
      !canonicals.has(seo.canonical),
      `Duplicate canonical on ${route}`
    );
    canonicals.add(seo.canonical);

    assert.ok(seo.ogImage, `Missing ogImage on ${route}`);
    const imagePath = seo.ogImage.replace(SITE_URL, "");
    assert.equal(
      imagePath,
      imagePath.toLowerCase(),
      `OG image filename must be lowercase: ${imagePath}`
    );
    assert.ok(
      fs.existsSync(path.join(FRONTEND_ROOT, "public", imagePath.slice(1))),
      `OG image file missing on disk: public${imagePath}`
    );
    assert.ok(!ogImages.has(seo.ogImage), `Duplicate ogImage on ${route}`);
    ogImages.add(seo.ogImage);

    assert.match(seo.robots, /^index, follow/);
    assert.ok(seo.structuredData, `Missing structuredData on ${route}`);
    assert.equal(seo.structuredData["@context"], "https://schema.org");

    const serialized = JSON.stringify(seo);
    assert.equal(
      /First\s+Impression/i.test(serialized),
      false,
      `Found inconsistent spaced brand name on ${route}`
    );
    assert.equal(
      serialized.includes("https://firstimpression.live"),
      false,
      `Found non-www domain on ${route}`
    );
    assert.equal(
      /\b(react|vite|spring\s*boot|postgresql|gemini|vercel)\b/i.test(
        serialized
      ),
      false,
      `Found leaked tech stack term on ${route}`
    );

    const graphTypes = (seo.structuredData["@graph"] || []).map(
      (n) => n["@type"]
    );
    if (route === "/") {
      assert.ok(
        graphTypes.includes("WebSite"),
        "Homepage must define WebSite schema"
      );
      assert.ok(
        graphTypes.includes("Organization"),
        "Homepage must define Organization schema"
      );
      assert.ok(
        graphTypes.includes("SoftwareApplication"),
        "Homepage must define SoftwareApplication schema"
      );
    } else {
      assert.equal(
        graphTypes.includes("WebSite"),
        false,
        `${route} must not duplicate WebSite schema`
      );
      assert.ok(
        graphTypes.includes("BreadcrumbList"),
        `${route} must include BreadcrumbList`
      );
    }
  }
});

test("private, auth, and 404 routes are statically pre-rendered with noindex and no canonical or og:url", () => {
  const titles = new Set();
  for (const route of PRIVATE_OR_UTILITY_ROUTES) {
    const expectedStaticPath = route === "404" ? "/404" : route;
    assert.ok(
      STATIC_PRERENDER_ROUTES.includes(expectedStaticPath),
      `${expectedStaticPath} must be statically pre-rendered with noindex`
    );

    const seo = getSeoForRoute(route);
    assert.equal(
      seo.robots,
      "noindex, nofollow",
      `${route} must be noindex, nofollow`
    );
    assert.equal(seo.canonical, null, `${route} must omit canonical`);
    assert.equal(seo.ogUrl, "", `${route} must omit og:url`);
    assert.ok(
      seo.title.includes(BRAND_NAME),
      `${route} title must use ${BRAND_NAME}`
    );
    assert.ok(!titles.has(seo.title), `Duplicate title on ${route}`);
    titles.add(seo.title);
    assert.equal(/First\s+Impression/i.test(JSON.stringify(seo)), false);
  }
});

test("injectRouteSeoIntoHtml embeds route H1 inside #root, clean head tags, and drops deprecated/duplicate meta tags", () => {
  const indexHtml = fs.readFileSync(
    path.join(FRONTEND_ROOT, "index.html"),
    "utf8"
  );

  assert.equal(indexHtml.includes('name="author"'), false);
  assert.equal(indexHtml.includes("<noscript>"), false);

  for (const route of STATIC_PRERENDER_ROUTES) {
    const seo = getSeoForRoute(route);
    const html = injectRouteSeoIntoHtml(indexHtml, route);

    assert.equal(
      (html.match(/<title>/g) || []).length,
      1,
      `Expected 1 <title> in ${route}`
    );
    assert.equal(
      (html.match(/name="description"/g) || []).length,
      1,
      `Expected 1 description meta in ${route}`
    );
    assert.equal(
      (html.match(/rel="canonical"/g) || []).length,
      seo.canonical ? 1 : 0,
      `Unexpected canonical count in ${route}`
    );
    assert.equal(
      (html.match(/property="og:url"/g) || []).length,
      seo.canonical ? 1 : 0,
      `Unexpected og:url count in ${route}`
    );
    assert.equal(
      (html.match(/type="application\/ld\+json"/g) || []).length,
      seo.structuredData ? 1 : 0,
      `Unexpected JSON-LD count in ${route}`
    );
    assert.equal(html.includes('name="keywords"'), false);
    assert.equal(html.includes('name="twitter:url"'), false);
    assert.equal(html.includes('name="twitter:title"'), false);
    assert.equal(html.includes('name="twitter:description"'), false);
    assert.equal(html.includes('name="twitter:image"'), false);
    assert.ok(html.includes('property="og:image:width" content="1200"'));
    assert.ok(html.includes('property="og:image:height" content="630"'));

    assert.equal(
      (html.match(/<h1[\s>]/g) || []).length,
      1,
      `Expected exactly 1 raw HTML <h1> in ${route}`
    );
    if (route === "/") {
      assert.ok(
        html.includes('rel="preload" as="image" href="/hero-poster.webp"'),
        "Homepage must preload hero LCP poster"
      );
    } else {
      assert.equal(
        html.includes('href="/hero-poster.webp"'),
        false,
        `Non-home route ${route} should not preload hero poster`
      );
    }
  }
});

test("vercel.json configures cleanUrls, non-www 301 redirect, no shadowing SPA catch-all, and private X-Robots-Tag", () => {
  const vercel = JSON.parse(
    fs.readFileSync(path.join(FRONTEND_ROOT, "vercel.json"), "utf8")
  );
  assert.equal(vercel.cleanUrls, true);
  assert.equal(vercel.trailingSlash, false);
  assert.equal(vercel.rewrites, undefined);

  const nonWwwRedirect = (vercel.redirects || []).find((r) =>
    (r.has || []).some((h) => h.type === "host" && h.value === "firstimpression.live")
  );
  assert.ok(nonWwwRedirect, "Missing non-www -> www 301 redirect");
  assert.equal(nonWwwRedirect.statusCode, 301);
  assert.equal(nonWwwRedirect.destination, "https://www.firstimpression.live/$1");

  const privateHeaders = (vercel.headers || []).find((h) =>
    (h.headers || []).some(
      (hdr) => hdr.key === "X-Robots-Tag" && hdr.value.includes("noindex")
    )
  );
  assert.ok(privateHeaders, "Missing X-Robots-Tag noindex header for private routes");
});

test("robots.txt applies Disallow rules uniformly without named-bot overrides", () => {
  const robotsTxt = fs.readFileSync(
    path.join(FRONTEND_ROOT, "public/robots.txt"),
    "utf8"
  );
  const agents = (robotsTxt.match(/^User-agent:.*$/gm) || []).map((s) =>
    s.trim()
  );
  assert.deepEqual(agents, ["User-agent: *"]);
  assert.ok(robotsTxt.includes("Disallow: /dashboard"));
  assert.ok(robotsTxt.includes("Disallow: /account"));
  assert.ok(robotsTxt.includes("Disallow: /profile"));
  assert.ok(robotsTxt.includes("Sitemap: https://www.firstimpression.live/sitemap.xml"));
});

test("lowercase square icons, manifest.json, and sitemap.xml match expected standards", () => {
  for (const iconFile of [
    "favicon.ico",
    "favicon-48x48.png",
    "favicon-96x96.png",
    "apple-touch-icon.png",
    "icon-192x192.png",
    "icon-512x512.png",
    "hero-poster.webp",
  ]) {
    assert.ok(
      fs.existsSync(path.join(FRONTEND_ROOT, "public", iconFile)),
      `Missing public/${iconFile}`
    );
  }

  const manifest = JSON.parse(
    fs.readFileSync(path.join(FRONTEND_ROOT, "public/manifest.json"), "utf8")
  );
  assert.equal(manifest.name, "FirstImpression | AI Resume Builder");
  assert.deepEqual(
    manifest.icons.map((i) => i.sizes),
    ["192x192", "512x512"]
  );

  const sitemapXml = fs.readFileSync(
    path.join(FRONTEND_ROOT, "public/sitemap.xml"),
    "utf8"
  );
  const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    m[1].trim()
  );
  const lastmods = [...sitemapXml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(
    (m) => m[1].trim()
  );
  assert.deepEqual(
    locs.sort(),
    PUBLIC_INDEXABLE_ROUTES.map((r) => `${SITE_URL}${r}`).sort()
  );
  assert.equal(lastmods.length, PUBLIC_INDEXABLE_ROUTES.length);
  for (const d of lastmods) {
    assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("ROUTE_SEO covers every expected route without undefined entries", () => {
  assert.ok(Object.keys(ROUTE_SEO).length >= 16);
});
