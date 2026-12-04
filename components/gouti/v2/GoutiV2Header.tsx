"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SoftCta from "@/components/gouti/landing2/SoftCta";
import { DrawablyButton } from "@/components/gouti/v2/Drawably";
import DrawablyCta from "@/components/gouti/v2/DrawablyCta";
import { BLOG_PATH, isSoftMarketingHome } from "@/lib/site-paths";

export type GoutiV2NavLink = {
  key: string;
  label: string;
  href: string;
  isActive?: (pathname: string, hash: string) => boolean;
};

export type GoutiV2NavAction = {
  key: string;
  label: string;
  onClick: () => void;
};

export type GoutiV2NavItem = GoutiV2NavLink | GoutiV2NavAction;

function isNavAction(item: GoutiV2NavItem): item is GoutiV2NavAction {
  return "onClick" in item;
}

function buildNav(basePath: string) {
  const home = basePath || "/gouti";
  const isMarketingHome = isSoftMarketingHome(home);
  const blogHref = isMarketingHome ? BLOG_PATH : "/gouti/blog";
  return [
    {
      href: isMarketingHome ? `${home}#intro` : home,
      label: "Home",
      isActive: (pathname: string, hash: string) =>
        (pathname === home || (home === "/" && pathname === "/landing2")) &&
        (isMarketingHome
          ? hash === "" || hash === "intro" || hash === "hero" || hash === "hero2"
          : hash === "" || hash === "hero"),
    },
    {
      href: `${home}#pricing`,
      label: "Pricing",
      isActive: (pathname: string, hash: string) =>
        pathname === home && hash === "pricing",
    },
    {
      href: blogHref,
      label: "Blog",
      isActive: (pathname: string, _hash: string) =>
        pathname.startsWith(blogHref),
    },
    {
      href: `${home}#about`,
      label: "About",
      isActive: (pathname: string, hash: string) =>
        pathname === home && (hash === "about" || hash === "backstory"),
    },
  ] as const;
}

function useLocationHash() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace(/^#/, ""));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return hash;
}

export default function GoutiV2Header({
  basePath = "/gouti",
  ctaLabel = "Sign-in",
  ctaHref = "/signin",
  ctaOnClick,
  ctaBrand = false,
  ctaSoft = false,
  ctaSoftVariant = "brand",
  ctaDisabled = false,
  navItems,
  brandLinked = true,
}: {
  /** Root path for Home / section anchors (e.g. `/landing`). */
  basePath?: string;
  /** Header CTA label (defaults to Sign-in). */
  ctaLabel?: string;
  /** Header CTA destination (defaults to /signin). */
  ctaHref?: string;
  /** Prefer click handler over navigation (e.g. Download Blueprint). */
  ctaOnClick?: () => void;
  /** Use the yellow brand CTA instead of outline Sign-in. */
  ctaBrand?: boolean;
  /** Fast CSS button (landing2) instead of Drawably. */
  ctaSoft?: boolean;
  /** SoftCta fill: yellow brand or black Subscribe-style. */
  ctaSoftVariant?: "brand" | "dark";
  ctaDisabled?: boolean;
  /** When set, replaces default Home / Pricing / Blog / About. */
  navItems?: GoutiV2NavItem[];
  /** When false, logo is decorative (delivery page — no exit to marketing). */
  brandLinked?: boolean;
} = {}) {
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const hash = useLocationHash();
  const [menuOpen, setMenuOpen] = useState(false);
  const nav: GoutiV2NavItem[] =
    navItems ??
    buildNav(basePath).map((item) => ({
      ...item,
      key: item.href,
    }));

  function renderNavItem(item: GoutiV2NavItem, mobile: boolean) {
    if (isNavAction(item)) {
      return (
        <button
          key={item.key}
          type="button"
          className={
            mobile ? "gouti-v2-nav__mobile-link" : "gouti-v2-nav__link"
          }
          onClick={() => {
            if (mobile) setMenuOpen(false);
            item.onClick();
          }}
        >
          {item.label}
        </button>
      );
    }

    const active = item.isActive?.(pathname, hash) ?? false;
    const className = mobile
      ? "gouti-v2-nav__mobile-link"
      : `gouti-v2-nav__link${active ? " is-active" : ""}`;

    return (
      <Link
        key={item.key}
        href={item.href}
        className={className}
        aria-current={!mobile && active ? "page" : undefined}
        onClick={mobile ? () => setMenuOpen(false) : undefined}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <header className="gouti-v2-nav" aria-label="Site">
      <div className="gouti-v2-nav__shell">
        {brandLinked ? (
          <Link
            href={basePath}
            className="gouti-v2-nav__brand"
            aria-label="Your Blueprint home"
          >
            <span className="sr-only">Your Blueprint</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gouti-v2-nav__logo gouti-v2-nav__logo--mark"
              src="/logo-dp.svg"
              alt=""
              width={28}
              height={28}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gouti-v2-nav__logo gouti-v2-nav__logo--full"
              src="/logo.svg"
              alt=""
              width={160}
              height={33}
            />
          </Link>
        ) : (
          <span
            className="gouti-v2-nav__brand gouti-v2-nav__brand--static"
            aria-label="Your Blueprint"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gouti-v2-nav__logo gouti-v2-nav__logo--mark"
              src="/logo-dp.svg"
              alt=""
              width={28}
              height={28}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gouti-v2-nav__logo gouti-v2-nav__logo--full"
              src="/logo.svg"
              alt=""
              width={160}
              height={33}
            />
          </span>
        )}

        <nav className="gouti-v2-nav__links" aria-label="Primary">
          {nav.map((item) => renderNavItem(item, false))}
        </nav>

        <div className="gouti-v2-nav__end">
          <button
            type="button"
            className="gouti-v2-nav__menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
          {ctaBrand && ctaSoft ? (
            <SoftCta
              href={ctaOnClick ? undefined : ctaHref}
              onClick={ctaOnClick}
              disabled={ctaDisabled}
              variant={ctaSoftVariant}
              className={`gouti-v2-nav__cta gouti-v2-nav__cta--brand${ctaSoftVariant === "dark" ? " gouti-v2-nav__cta--dark" : ""}`}
            >
              {ctaLabel}
            </SoftCta>
          ) : ctaBrand ? (
            <DrawablyCta
              href={ctaHref}
              className="gouti-v2-nav__cta gouti-v2-nav__cta--brand"
            >
              {ctaLabel}
            </DrawablyCta>
          ) : (
            <DrawablyButton
              variant="outline"
              tone="neutral"
              stroke="#9a9a9a"
              width={0.7}
              roughness={0.85}
              className="gouti-v2-nav__cta"
              type="button"
              onClick={() => {
                if (ctaOnClick) {
                  ctaOnClick();
                  return;
                }
                router.push(ctaHref);
              }}
            >
              {ctaLabel}
            </DrawablyButton>
          )}
        </div>
      </div>

      {menuOpen ? (
        <nav className="gouti-v2-nav__mobile" aria-label="Mobile">
          {nav.map((item) => renderNavItem(item, true))}
          <div className="gouti-v2-nav__mobile-cta">
            {ctaBrand && ctaSoft ? (
              <SoftCta
                href={ctaOnClick ? undefined : ctaHref}
                onClick={
                  ctaOnClick
                    ? () => {
                        setMenuOpen(false);
                        ctaOnClick();
                      }
                    : undefined
                }
                disabled={ctaDisabled}
                variant={ctaSoftVariant}
                className={`gouti-v2-nav__mobile-signin gouti-v2-nav__cta--brand${ctaSoftVariant === "dark" ? " gouti-v2-nav__cta--dark" : ""}`}
              >
                {ctaLabel}
              </SoftCta>
            ) : ctaBrand ? (
              <DrawablyCta
                href={ctaHref}
                className="gouti-v2-nav__mobile-signin gouti-v2-nav__cta--brand"
              >
                {ctaLabel}
              </DrawablyCta>
            ) : (
              <DrawablyButton
                variant="outline"
                tone="neutral"
                stroke="#9a9a9a"
                width={0.7}
                roughness={0.85}
                className="gouti-v2-nav__mobile-signin"
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  if (ctaOnClick) {
                    ctaOnClick();
                    return;
                  }
                  router.push(ctaHref);
                }}
              >
                {ctaLabel}
              </DrawablyButton>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
