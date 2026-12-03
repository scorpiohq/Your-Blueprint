/**
 * Cross-page white fade for the gouti journey.
 * Overlay lives on document.body so it survives Next client navigations.
 */

const OVERLAY_ID = "gouti-journey-fade";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function ensureOverlay(): HTMLElement {
  let overlay = document.getElementById(OVERLAY_ID);
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:99999",
    "background:#ffffff",
    "opacity:0",
    "pointer-events:none",
    `transition:opacity 0.55s ${EASE}`,
  ].join(";");
  document.body.appendChild(overlay);
  return overlay;
}

type RouterLike = {
  push: (href: string) => void;
  replace: (href: string) => void;
};

function coverThen(next: () => void, durationMs: number) {
  const overlay = ensureOverlay();
  overlay.style.pointerEvents = "auto";

  // Force reflow so the opacity transition always plays
  void overlay.offsetHeight;
  requestAnimationFrame(() => {
    overlay.style.opacity = "1";
  });

  window.setTimeout(next, durationMs);
}

/**
 * Fade to white, then run `next` on the same page. Call `journeyFadeIn()` after.
 */
export function journeyFadeThen(
  next: () => void,
  options?: { durationMs?: number },
) {
  if (typeof window === "undefined") {
    next();
    return;
  }

  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const durationMs = prefersReduced ? 0 : (options?.durationMs ?? 420);
  coverThen(next, durationMs);
}

/** Same-path `#section` links — scroll only (never leave the white cover stuck). */
function sameDocumentHashId(href: string): string | null {
  try {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    const current = window.location.pathname.replace(/\/$/, "") || "/";
    const next = url.pathname.replace(/\/$/, "") || "/";
    if (current !== next) return null;
    if (!url.hash || url.hash === "#") return null;
    return decodeURIComponent(url.hash.slice(1));
  } catch {
    return null;
  }
}

function scrollToHashId(id: string) {
  const nextHash = `#${id}`;
  if (window.location.hash !== nextHash) {
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${nextHash}`);
    window.dispatchEvent(new Event("hashchange"));
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Fade to white, then navigate. Call `journeyFadeIn()` on the destination.
 * Same-page hash links skip the fade and just scroll.
 */
export function journeyFadeTo(
  href: string,
  router: RouterLike,
  options?: {
    replace?: boolean;
    durationMs?: number;
    /** Full document load — reliable after Set-Cookie + server blueprint page */
    hardNavigate?: boolean;
  },
) {
  if (typeof window === "undefined") {
    router.push(href);
    return;
  }

  const hashId = sameDocumentHashId(href);
  if (hashId !== null) {
    // Clear a stuck cover from an earlier bad hash navigation, then scroll.
    journeyFadeIn(0);
    scrollToHashId(hashId);
    return;
  }

  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const durationMs = prefersReduced ? 0 : (options?.durationMs ?? 520);
  const crossesWithHash = href.includes("#");

  coverThen(() => {
    if (options?.hardNavigate) {
      window.location.assign(href);
      return;
    }
    if (options?.replace) router.replace(href);
    else router.push(href);
    // Marketing hash targets (e.g. /#pricing from /blog) often skip journeyFadeIn —
    // clear the cover so the page can't stay stuck white.
    if (crossesWithHash) {
      window.setTimeout(() => journeyFadeIn(280), 120);
    }
  }, durationMs);
}

/**
 * Fade the white cover away after the next page has mounted.
 */
export function journeyFadeIn(durationMs = 580) {
  if (typeof window === "undefined") return;

  const overlay = document.getElementById(OVERLAY_ID);
  if (!overlay) return;

  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ms = prefersReduced ? 0 : durationMs;

  overlay.style.pointerEvents = "none";
  requestAnimationFrame(() => {
    overlay.style.opacity = "0";
  });

  window.setTimeout(() => {
    overlay.remove();
  }, ms + 40);
}
