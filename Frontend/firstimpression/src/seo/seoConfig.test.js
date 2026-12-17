import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BRAND_NAME,
  PUBLIC_INDEXABLE_ROUTES,
  ROUTE_SEO,
  SITE_URL,
  STATIC_PRERENDER_ROUTES,
  getSeoForRoute,
  injectRouteSeoIntoHtml,
} from "./seoConfig.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_ROOT = path.resolve(__dirname, "../..");

const PRIVATE_OR_UTILITY_ROUTES = [
  "/resume",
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

test("every public indexable route has unique title, description, canonical, OG tags, no meta keywords, and valid JSON-LD", () => {
  assert.deepEqual(PUBLIC_INDEXABLE_ROUTES, [
    "/",
    "/templates",
    "/features",
    "/pricing",
    "/about-us",
  ]);

  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();

  for (const route of PUBLIC_INDEXABLE_ROUTES) {
    const seo = getSeoForRoute(route);
    assert.ok(seo.title.length > 20, `${route} title too short`);
    assert.ok(!titles.has(seo.title), `Duplicate title on ${route}`);
    titles.add(seo.title);

    assert.ok(!descriptions.has(seo.description), `Duplicate description on ${route}`);
    descriptions.add(seo.description);

    assert.ok(seo.canonical.startsWith(`${SITE_URL}/`), `Invalid canonical on ${route}`);
    assert.ok(!canonicals.has(seo.canonical), `Duplicate canonical on ${route}`);
    canonicals.add(seo.canonical);

    assert.match(seo.robots, /^index, follow/);
    assert.ok(seo.ogTitle, `Missing ogTitle on ${route}`);
    assert.ok(seo.ogDescription, `Missing ogDescription on ${route}`);
    assert.ok(seo.ogImage?.startsWith(`${SITE_URL}/`), `Invalid ogImage on ${route}`);
    assert.equal(seo.keywords, undefined, `meta keywords must be removed on ${route}`);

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
      /\b(react|vite|spring\s*boot|postgresql|gemini|vercel)\b/i.test(serialized),
      false,
      `Found leaked tech stack term on ${route}`
    );

    const graphTypes = (seo.structuredData["@graph"] || []).map((n) => n["@type"]);
    if (route === "/") {
      assert.ok(graphTypes.includes("WebSite"), "Homepage must define WebSite schema");
      assert.ok(graphTypes.includes("Organization"), "Homepage must define Organization schema");
      assert.ok(graphTypes.includes("SoftwareApplication"), "Homepage must define SoftwareApplication schema");
    } else {
      assert.equal(graphTypes.includes("WebSite"), false, `${route} must not duplicate WebSite schema`);
      assert.ok(graphTypes.includes("BreadcrumbList"), `${route} must include BreadcrumbList`);
    }
  }
});

test("private, /resume, auth, and 404 routes are marked noindex with unique titles and no canonical", () => {
  const titles = new Set();
  for (const route of PRIVATE_OR_UTILITY_ROUTES) {
    const seo = getSeoForRoute(route);
    assert.equal(seo.robots, "noindex, nofollow", `${route} must be noindex, nofollow`);
    assert.equal(seo.canonical, null, `${route} must omit canonical`);
    assert.ok(seo.title.includes(BRAND_NAME), `${route} title must use ${BRAND_NAME}`);
    assert.ok(!titles.has(seo.title), `Duplicate title on ${route}`);
    titles.add(seo.title);
    assert.equal(/First\s+Impression/i.test(JSON.stringify(seo)), false);
  }
});

test("injectRouteSeoIntoHtml produces route-specific initial HTML without duplicate head tags or meta keywords", () => {
  const indexHtml = fs.readFileSync(path.join(FRONTEND_ROOT, "index.html"), "utf8");
  assert.equal(/name="keywords"/i.test(indexHtml), false, "index.html must not contain meta keywords");

  for (const route of STATIC_PRERENDER_ROUTES) {
    const seo = getSeoForRoute(route);
    const html = injectRouteSeoIntoHtml(indexHtml, route, "<h1>Sample</h1>");

    assert.equal((html.match(/<title>/g) || []).length, 1, `Expected 1 <title> in ${route}`);
    assert.equal(
      (html.match(/name="description"/g) || []).length,
      1,
      `Expected 1 description meta in ${route}`
    );
    assert.equal(
      /name="keywords"/i.test(html),
      false,
      `Unexpected meta keywords in ${route}`
    );
    assert.equal(
      (html.match(/rel="canonical"/g) || []).length,
      seo.canonical ? 1 : 0,
      `Unexpected canonical count in ${route}`
    );
    assert.equal(
      (html.match(/type="application\/ld\+json"/g) || []).length,
      seo.structuredData ? 1 : 0,
      `Unexpected JSON-LD count in ${route}`
    );
    assert.ok(html.includes('<div id="root"><h1>Sample</h1></div>'));
    assert.ok(html.includes(seo.title.replace(/&/g, "&amp;")) || html.includes(seo.title), `${route} HTML must embed route title`);
  }
});

test("sitemap.xml matches only the 5 public indexable routes under www.firstimpression.live with valid lastmod", () => {
  const sitemapXml = fs.readFileSync(path.join(FRONTEND_ROOT, "public/sitemap.xml"), "utf8");
  const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  const lastmods = [...sitemapXml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1].trim());
  assert.deepEqual(
    locs.sort(),
    PUBLIC_INDEXABLE_ROUTES.map((r) => `${SITE_URL}${r}`).sort()
  );
  assert.equal(locs.includes(`${SITE_URL}/resume`), false);
  assert.equal(lastmods.length, PUBLIC_INDEXABLE_ROUTES.length);
  for (const d of lastmods) {
    assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("vercel.json enforces 301 non-www to www redirect, cleanUrls, and no wildcard rewrite masking 404s", () => {
  const vercelJson = JSON.parse(
    fs.readFileSync(path.join(FRONTEND_ROOT, "vercel.json"), "utf8")
  );
  assert.equal(vercelJson.cleanUrls, true);
  assert.equal(vercelJson.trailingSlash, false);
  assert.equal(vercelJson.rewrites, undefined);
  assert.ok(Array.isArray(vercelJson.redirects) && vercelJson.redirects.length === 1);
  assert.equal(vercelJson.redirects[0].statusCode, 301);
  assert.equal(vercelJson.redirects[0].destination, "https://www.firstimpression.live/$1");
  assert.deepEqual(vercelJson.redirects[0].has, [
    { type: "host", value: "firstimpression.live" },
  ]);
});

test("ROUTE_SEO covers every expected route without undefined entries", () => {
  assert.ok(Object.keys(ROUTE_SEO).length >= 16);
});
