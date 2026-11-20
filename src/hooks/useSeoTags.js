import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://www.appealingapparels.com";

// Pages that are per-user or transactional — never useful in search results.
const NOINDEX_PREFIXES = [
  "/admin",
  "/cart",
  "/checkout",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/orders",
  "/account",
  "/wishlist",
];

function setHeadTag(selector, create, attrs) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

/**
 * Keeps <link rel="canonical">, og:url and meta robots in step with the
 * current route. The static tags in index.html can only describe one URL;
 * without this every page would claim to be a duplicate of that one.
 * Query strings (filters, tracking params) are dropped from the canonical.
 */
export default function useSeoTags() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const url = `${SITE_URL}${path}`;
    setHeadTag('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    setHeadTag('meta[property="og:url"]', "meta", { property: "og:url", content: url });

    const noindex = NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
    const robots = document.querySelector('meta[name="robots"]');
    if (noindex) {
      setHeadTag('meta[name="robots"]', "meta", { name: "robots", content: "noindex, nofollow" });
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);
}
