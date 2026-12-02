import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../config/site";

/**
 * TUZATISH: original saytda canonical, og:locale, JSON-LD yo'q edi;
 * author va twitter:site "Lovable" deb turardi; sahifalar bo'lmagani
 * uchun har bir sahifaning o'z title/description'i ham yo'q edi.
 */

function upsertMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

interface SeoProps {
  title: string;
  description?: string;
  /** Mahsulot sahifasi uchun — Product JSON-LD qo'shiladi */
  jsonLd?: Record<string, unknown>;
  noIndex?: boolean;
}

export function Seo({ title, description, jsonLd, noIndex }: SeoProps) {
  const { pathname } = useLocation();
  const fullTitle =
    title === site.name ? `${site.name} — ${site.tagline}` : `${title} — ${site.name}`;
  const desc = description ?? site.description;
  const canonical = `${site.url}${pathname}`;

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', "name", "description", desc);
    upsertMeta('meta[name="author"]', "name", "author", site.name);
    upsertMeta('meta[name="robots"]', "name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    upsertMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", desc);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonical);
    upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
    upsertMeta('meta[property="og:locale"]', "property", "og:locale", "uz_UZ");
    upsertMeta('meta[property="og:site_name"]', "property", "og:site_name", site.name);

    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", desc);

    upsertLink("canonical", canonical);
  }, [fullTitle, desc, canonical, noIndex]);

  useEffect(() => {
    const id = "page-jsonld";
    document.getElementById(id)?.remove();
    if (!jsonLd) return;
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => document.getElementById(id)?.remove();
  }, [jsonLd]);

  return null;
}

/** Har sahifa almashganda yuqoriga qaytarish */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}
