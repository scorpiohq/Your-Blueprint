import Link from "next/link";
import {
  BLOG_PATH,
  HOME_PATH,
  POLICIES_PATH,
  SIGNIN_PATH,
} from "@/lib/site-paths";

function sectionHref(basePath: string, hash: string) {
  if (!basePath || basePath === "/") return `/#${hash}`;
  return `${basePath.replace(/\/$/, "")}#${hash}`;
}

/**
 * Basecamp-style slim footer — live homepage uses `/`.
 */
export default function Landing2SlimFooter({
  basePath = HOME_PATH,
  showQuickLinks = true,
}: {
  basePath?: string;
  /** Blueprint delivery — credit + copyright only. */
  showQuickLinks?: boolean;
}) {
  const year = new Date().getFullYear();

  const links = [
    { href: sectionHref(basePath, "intro"), label: "Home" },
    { href: sectionHref(basePath, "pricing"), label: "Pricing" },
    { href: sectionHref(basePath, "about"), label: "About" },
    { href: POLICIES_PATH, label: "Policies" },
    { href: BLOG_PATH, label: "Blog" },
    { href: SIGNIN_PATH, label: "Sign in" },
  ] as const;

  return (
    <footer className="l2-slim-footer" aria-label="Site">
      <p className="l2-slim-footer__credit">
        <span className="l2-slim-footer__credit-line l2-slim-footer__credit-line--lead">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-dp.svg"
            alt=""
            width={18}
            height={18}
            className="l2-slim-footer__mark"
          />
          Your Blueprint is designed by
        </span>
        <span className="l2-slim-footer__credit-line">
          a Creator, for Creators. ♡
        </span>
      </p>

      <nav
        className={`l2-slim-footer__nav${showQuickLinks ? "" : " l2-slim-footer__nav--minimal"}`}
        aria-label="Footer"
      >
        {showQuickLinks
          ? links.map((link, index) => (
              <span key={link.href} className="l2-slim-footer__item">
                {index > 0 ? (
                  <span className="l2-slim-footer__sep" aria-hidden>
                    ·
                  </span>
                ) : null}
                <Link href={link.href} className="l2-slim-footer__link">
                  {link.label}
                </Link>
              </span>
            ))
          : null}
        {showQuickLinks ? (
          <span className="l2-slim-footer__sep" aria-hidden>
            ·
          </span>
        ) : null}
        <span className="l2-slim-footer__copy">
          © {year} Your Blueprint. All rights reserved.
        </span>
      </nav>
    </footer>
  );
}
