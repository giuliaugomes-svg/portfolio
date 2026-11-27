/**
 * Internal links and routing.
 *
 * On the real site (Vercel), pages live at normal paths: /, /work, /projet-nouma.
 * For the private preview link, the host only serves one page, so the build
 * sets VITE_PREVIEW_ROUTING=1 and pages are chosen with ?p=work instead.
 */
const PREVIEW = import.meta.env.VITE_PREVIEW_ROUTING === "1";

/**
 * Folder the site is served from, without the trailing slash: "" on its own
 * domain, "/portfolio" on GitHub Pages (giuliaugomes-svg.github.io/portfolio/).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "").replace(/^\.$/, "");

/** Turns "/work", "/" or "/#about" into the right href for the current build. */
export function to(path: string): string {
  if (!PREVIEW) return BASE + path;
  const [page, hash] = path.split("#");
  const name = page.replace(/^\//, "");
  return (name ? `?p=${name}` : "?") + (hash ? `#${hash}` : "");
}

/** The current page as a path ("/", "/work", "/projet-nouma"). */
export function currentPage(): string {
  const name = new URLSearchParams(window.location.search).get("p");
  if (name) return `/${name}`;
  const path = window.location.pathname;
  const inside = BASE && path.startsWith(BASE) ? path.slice(BASE.length) : path;
  return inside.replace(/\/$/, "") || "/";
}

/**
 * If href points to one of our own pages, returns that page as a path plus
 * an optional #anchor. Returns null for mailto:, external links and
 * same-page anchors, which the browser handles normally.
 */
export function internalTarget(href: string): { page: string; hash: string } | null {
  const [base, hash = ""] = href.split("#");
  if (PREVIEW && base.startsWith("?")) {
    const name = new URLSearchParams(base.slice(1)).get("p");
    return { page: name ? `/${name}` : "/", hash };
  }
  if (!PREVIEW && base.startsWith("/") && !base.startsWith("//")) {
    if (BASE && base !== BASE && !base.startsWith(`${BASE}/`)) return null;
    return { page: base.slice(BASE.length) || "/", hash };
  }
  return null;
}
