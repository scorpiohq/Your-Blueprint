import Link from "next/link";

function buildNavLinks(basePath: string) {
  const home = basePath || "/gouti";
  return [
    { href: `${home}#how-it-works`, label: "How it works" },
    { href: `${home}#pricing`, label: "Pricing" },
    { href: `${home}#about`, label: "About" },
    { href: "/policies", label: "Our Policies" },
  ] as const;
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.35" cy="6.65" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThreadsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .55.04.81.1V9.01a6.33 6.33 0 0 0-.81-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.73a8.18 8.18 0 0 0 4.77 1.52V6.8a4.85 4.85 0 0 1-1-.11z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

const SOCIAL = [
  {
    href: "https://x.com/yourbluepriint",
    label: "X",
    external: true,
    Icon: XIcon,
  },
  {
    href: "https://instagram.com/yourbluepriint",
    label: "Instagram",
    external: true,
    Icon: InstagramIcon,
  },
  {
    href: "https://www.threads.com/yourbluepriint",
    label: "Threads",
    external: true,
    Icon: ThreadsIcon,
  },
  {
    href: "https://www.tiktok.com/@yourbluepriint",
    label: "TikTok",
    external: true,
    Icon: TikTokIcon,
  },
  {
    href: "mailto:hello@yourblueprint.in",
    label: "Email",
    external: false,
    Icon: MailIcon,
  },
] as const;

/**
 * Figma-style footer: chrome overlaid on responsive art.
 * Desktop: desktopfooter.webp · Mobile: mobilefooter.webp
 * `imageOnly` — art only, no overlay (landing2 craft).
 */
export default function GoutiV2Footer({
  basePath = "/gouti",
  imageOnly = false,
  imageSrc = "/desktopfooter.webp",
  mobileImageSrc = "/mobilefooter.webp",
}: {
  /** Root path for logo + section anchors (e.g. `/landing`). */
  basePath?: string;
  /** Hide logo/nav/social — keep the footer image only. */
  imageOnly?: boolean;
  /** Desktop footer art. */
  imageSrc?: string;
  /** Mobile footer art (falls back to imageSrc when same). */
  mobileImageSrc?: string;
} = {}) {
  const navLinks = buildNavLinks(basePath);
  const usePicture = mobileImageSrc !== imageSrc;

  return (
    <footer
      className={`gouti-v2-footer${imageOnly ? " gouti-v2-footer--image-only" : ""}`}
      aria-label="Footer"
    >
      {usePicture ? (
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet={mobileImageSrc}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt=""
            width={3168}
            height={1784}
            className="gouti-v2-footer__bg"
          />
        </picture>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt=""
          width={3168}
          height={1784}
          className="gouti-v2-footer__bg"
        />
      )}

      {!imageOnly ? (
        <div className="gouti-v2-footer__content">
          <div className="gouti-v2-footer__row gouti-v2-footer__row--top">
            <Link href={basePath} className="gouti-v2-footer__logo-link">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Your Blueprint"
                width={160}
                height={33}
                className="gouti-v2-footer__logo"
              />
            </Link>
            <p className="gouti-v2-footer__tagline">
              Built by Creator, for Creators. ♡
            </p>
          </div>

          <nav className="gouti-v2-footer__nav" aria-label="Footer">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="gouti-v2-footer__nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="gouti-v2-footer__row gouti-v2-footer__row--bottom">
            <div className="gouti-v2-footer__social">
              {SOCIAL.map(({ href, label, external, Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="gouti-v2-footer__social-btn"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
            <p className="gouti-v2-footer__copy">
              ©Your Blueprint, 2026. All rights reserved.
            </p>
          </div>
        </div>
      ) : null}
    </footer>
  );
}
