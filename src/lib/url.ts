const RAW_BASE = import.meta.env.BASE_URL || "/";

/**
 * Normalized base path with leading and trailing slash.
 * "/" for root deployment, "/repo-name/" for GitHub Pages project sites.
 */
export const BASE_URL =
  RAW_BASE === "/" ? "/" : `/${RAW_BASE.replace(/^\/+|\/+$/g, "")}/`;

/**
 * Prefix an internal path with the configured base path.
 * Absolute URLs, protocol-relative URLs and hashes are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path) return BASE_URL;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path) || path.startsWith("#")) {
    return path;
  }
  if (BASE_URL === "/") {
    return path.startsWith("/") ? path : `/${path}`;
  }
  const baseNoSlash = BASE_URL.slice(0, -1);
  if (path === baseNoSlash) return BASE_URL;
  if (path.startsWith(BASE_URL)) return path;
  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
}

/** Remove the configured base path from a pathname. */
export function stripBase(pathname: string): string {
  if (!pathname) return "/";
  if (BASE_URL === "/") {
    return pathname.startsWith("/") ? pathname : `/${pathname}`;
  }
  const baseNoSlash = BASE_URL.slice(0, -1);
  if (pathname === baseNoSlash || pathname.startsWith(BASE_URL)) {
    const rest = pathname.slice(baseNoSlash.length);
    return rest === "" ? "/" : rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/** Normalize a pathname: leading slash, no trailing slash (except root). */
export function normalizePath(path: string): string {
  const [pathname] = path.split(/[?#]/);
  let clean = pathname || "/";
  if (!clean.startsWith("/")) clean = `/${clean}`;
  if (clean.length > 1) clean = clean.replace(/\/+$/, "");
  return clean || "/";
}

/** Whether a nav href is active for the current pathname. */
export function isNavActive(currentPathname: string, href: string): boolean {
  const current = normalizePath(stripBase(currentPathname));
  const target = normalizePath(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}
