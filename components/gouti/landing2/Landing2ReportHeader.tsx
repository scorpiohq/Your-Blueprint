"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { downloadReportPdf } from "@/lib/client-download-report";

function ProfileIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Signed-in report header for landing2 / report-pages-3 craft.
 * Logo + Download Blueprint CTA + profile menu (Download / Review / Sign out).
 */
export default function Landing2ReportHeader({
  userName,
  reportHref = "/gouti/report-pages-3",
  signOutHref = "/signin",
  homeHref = "/landing2",
  submissionId,
  onReview,
}: {
  userName: string;
  reportHref?: string;
  signOutHref?: string;
  homeHref?: string;
  submissionId?: string;
  onReview?: () => void;
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloadPhase, setDownloadPhase] = useState<
    "idle" | "loading" | "error"
  >("idle");
  const firstName = userName.trim().split(/\s+/)[0] || "Profile";

  useEffect(() => {
    if (!profileOpen && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [profileOpen, menuOpen]);

  async function handleDownload() {
    if (downloadPhase === "loading") return;
    setDownloadPhase("loading");
    try {
      await downloadReportPdf({ userName, submissionId });
      setDownloadPhase("idle");
      setProfileOpen(false);
      setMenuOpen(false);
    } catch {
      setDownloadPhase("error");
    }
  }

  function openReview() {
    setProfileOpen(false);
    setMenuOpen(false);
    onReview?.();
  }

  const downloadLabel =
    downloadPhase === "loading"
      ? "Downloading…"
      : downloadPhase === "error"
        ? "Try again"
        : "Download Blueprint";

  const menuItemClass =
    "block w-full px-4 py-2.5 text-left text-sm font-medium text-[#1a1a1a] transition hover:bg-black/[0.04] disabled:cursor-wait";

  return (
    <header className="l2-report-header">
      <div className="l2-report-header__shell">
        <Link href={homeHref} className="l2-report-header__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="l2-report-header__logo-mark"
            src="/logo-dp.svg"
            alt=""
            width={28}
            height={28}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="l2-report-header__logo-full"
            src="/logo.svg"
            alt="Your Blueprint"
            width={160}
            height={33}
          />
        </Link>

        <div className="l2-report-header__end">
          <button
            type="button"
            className="l2-soft-cta l2-soft-cta--brand l2-report-header__download hidden sm:inline-flex"
            disabled={downloadPhase === "loading"}
            onClick={() => void handleDownload()}
          >
            {downloadLabel}
          </button>

          <div className="relative hidden lg:block">
            <button
              type="button"
              onClick={() => setProfileOpen((open) => !open)}
              className="l2-report-header__profile"
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <span className="l2-report-header__avatar">
                <ProfileIcon />
              </span>
              <span className="l2-report-header__name">{firstName}</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${profileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {profileOpen ? (
              <>
                <button
                  type="button"
                  className="fixed inset-0 z-10 cursor-default"
                  aria-label="Close profile menu"
                  onClick={() => setProfileOpen(false)}
                />
                <div className="l2-report-header__menu" role="menu">
                  <p className="l2-report-header__menu-kicker">Signed in as</p>
                  <Link
                    href={reportHref}
                    className="l2-report-header__menu-user"
                    onClick={() => setProfileOpen(false)}
                    role="menuitem"
                  >
                    {userName}
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => void handleDownload()}
                    disabled={downloadPhase === "loading"}
                    className={menuItemClass}
                  >
                    {downloadPhase === "loading"
                      ? "Downloading…"
                      : downloadPhase === "error"
                        ? "Try download again"
                        : "Download"}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={openReview}
                    className={menuItemClass}
                  >
                    Review
                  </button>
                  <Link
                    href={signOutHref}
                    className={menuItemClass}
                    onClick={() => setProfileOpen(false)}
                    role="menuitem"
                  >
                    Sign out
                  </Link>
                </div>
              </>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="l2-report-header__burger lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span className="text-xl leading-none">×</span>
            ) : (
              <span className="flex flex-col gap-1" aria-hidden>
                <span className="block h-0.5 w-5 bg-[#1a1a1a]" />
                <span className="block h-0.5 w-5 bg-[#1a1a1a]" />
                <span className="block h-0.5 w-5 bg-[#1a1a1a]" />
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="l2-report-header__mobile lg:hidden">
          <div className="l2-report-header__mobile-card">
            <p className="l2-report-header__menu-kicker">Signed in as</p>
            <p className="l2-report-header__menu-user !px-0">{userName}</p>
          </div>
          <button
            type="button"
            className="l2-soft-cta l2-soft-cta--brand l2-soft-cta--block"
            disabled={downloadPhase === "loading"}
            onClick={() => void handleDownload()}
          >
            {downloadLabel}
          </button>
          <button
            type="button"
            className="l2-soft-cta l2-soft-cta--dark l2-soft-cta--block"
            onClick={openReview}
          >
            Share Review
          </button>
          <Link
            href={signOutHref}
            className="l2-report-header__mobile-signout"
            onClick={() => setMenuOpen(false)}
          >
            Sign out
          </Link>
        </div>
      ) : null}
    </header>
  );
}
