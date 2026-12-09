import { useLayoutEffect } from "react";
import {
  DEFAULT_IMAGE_ALT,
  DEFAULT_OG_IMAGE,
  INDEX_ROBOTS,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  getSeoForRoute,
  serializeJsonLd,
} from "../../seo/seoConfig";

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === "undefined") return;
  const selector = `meta[${attrName}="${attrValue}"]`;
  const existing = Array.from(document.head.querySelectorAll(selector));

  if (!content) {
    existing.forEach((node) => node.remove());
    return;
  }

  const target = existing[0] || document.createElement("meta");
  target.setAttribute(attrName, attrValue);
  target.setAttribute("content", content);
  target.setAttribute("data-seo", "true");
  if (!target.parentNode) {
    document.head.appendChild(target);
  }
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function upsertCanonical(href) {
  if (typeof document === "undefined") return;
  const existing = Array.from(
    document.head.querySelectorAll('link[rel="canonical"]')
  );

  if (!href) {
    existing.forEach((node) => node.remove());
    return;
  }

  const target = existing[0] || document.createElement("link");
  target.setAttribute("rel", "canonical");
  target.setAttribute("href", href);
  target.setAttribute("data-seo", "true");
  if (!target.parentNode) {
    document.head.appendChild(target);
  }
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function upsertStructuredData(structuredData) {
  if (typeof document === "undefined") return;
  const existing = Array.from(
    document.head.querySelectorAll('script[type="application/ld+json"]')
  );

  if (!structuredData) {
    existing.forEach((node) => node.remove());
    return;
  }

  const json = serializeJsonLd(structuredData);
  const target = existing[0] || document.createElement("script");
  target.setAttribute("type", "application/ld+json");
  target.setAttribute("data-seo", "true");
  if (target.textContent !== json) {
    target.textContent = json;
  }
  if (!target.parentNode) {
    document.head.appendChild(target);
  }
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

export default function Seo({
  routeKey = "/",
  title,
  description,
  canonical,
  robots,
  ogTitle,
  ogDescription,
  ogUrl,
  ogImage,
  ogImageAlt,
  structuredData,
}) {
  const overrides = {};
  if (title !== undefined) overrides.title = title;
  if (description !== undefined) overrides.description = description;
  if (canonical !== undefined) overrides.canonical = canonical;
  if (robots !== undefined) overrides.robots = robots;
  if (ogTitle !== undefined) overrides.ogTitle = ogTitle;
  if (ogDescription !== undefined) overrides.ogDescription = ogDescription;
  if (ogUrl !== undefined) overrides.ogUrl = ogUrl;
  if (ogImage !== undefined) overrides.ogImage = ogImage;
  if (ogImageAlt !== undefined) overrides.ogImageAlt = ogImageAlt;
  if (structuredData !== undefined) overrides.structuredData = structuredData;

  const seo = getSeoForRoute(routeKey, overrides);
  const resolvedDescription = seo.ogDescription || seo.description;
  const resolvedImage = seo.ogImage || DEFAULT_OG_IMAGE;

  useLayoutEffect(() => {
    if (typeof document === "undefined") return;

    document.title = seo.title;

    // Ensure at most one <title> element exists inside <head>
    const titles = Array.from(document.head.querySelectorAll("title"));
    for (let i = 1; i < titles.length; i += 1) {
      titles[i].remove();
    }

    upsertMeta("name", "description", resolvedDescription);
    upsertMeta("name", "keywords", "");
    upsertMeta("name", "robots", seo.robots || INDEX_ROBOTS);
    upsertCanonical(seo.canonical);

    upsertMeta("property", "og:type", seo.ogType || "website");
    upsertMeta("property", "og:url", seo.ogUrl || "");
    upsertMeta("property", "og:title", seo.ogTitle || seo.title);
    upsertMeta("property", "og:description", resolvedDescription);
    upsertMeta("property", "og:image", resolvedImage);
    upsertMeta("property", "og:image:width", OG_IMAGE_WIDTH);
    upsertMeta("property", "og:image:height", OG_IMAGE_HEIGHT);
    upsertMeta("property", "og:image:type", OG_IMAGE_TYPE);
    upsertMeta(
      "property",
      "og:image:alt",
      seo.ogImageAlt || DEFAULT_IMAGE_ALT
    );

    // Twitter/X automatically falls back to Open Graph values when twitter:card is set
    upsertMeta("name", "twitter:url", "");
    upsertMeta("name", "twitter:title", "");
    upsertMeta("name", "twitter:description", "");
    upsertMeta("name", "twitter:image", "");
    upsertMeta("name", "twitter:image:alt", "");

    upsertStructuredData(seo.structuredData);
  }, [
    seo.title,
    resolvedDescription,
    seo.robots,
    seo.canonical,
    seo.ogType,
    seo.ogUrl,
    seo.ogTitle,
    resolvedImage,
    seo.ogImageAlt,
    seo.structuredData,
  ]);

  return null;
}
