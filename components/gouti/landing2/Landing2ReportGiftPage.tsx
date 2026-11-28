"use client";

import Link from "next/link";
import { useState } from "react";
import Landing2BlueprintPager from "@/components/gouti/landing2/Landing2BlueprintPager";
import SoftCta from "@/components/gouti/landing2/SoftCta";
import { downloadReportPdf } from "@/lib/client-download-report";

const USER_NAME = "Lewis Hamilton";
const SOCIAL_HREF = "https://instagram.com/creatorandy";
const SOCIAL_HANDLE = "@creatorandy";

/**
 * Marc Lou–style gift / download landing — our logo, brand yellow, blueprint pager.
 * Route: /report-page
 */
export default function Landing2ReportGiftPage() {
  const [downloadPhase, setDownloadPhase] = useState<
    "idle" | "loading" | "error"
  >("idle");

  async function handleDownload() {
    if (downloadPhase === "loading") return;
    setDownloadPhase("loading");
    try {
      await downloadReportPdf({ userName: USER_NAME });
      setDownloadPhase("idle");
    } catch {
      setDownloadPhase("error");
    }
  }

  const downloadLabel =
    downloadPhase === "loading"
      ? "Downloading…"
      : downloadPhase === "error"
        ? "Try again"
        : "Download Blueprint";

  return (
    <div className="rp-gift landing-soft">
      <div className="rp-gift__frame">
        <div className="rp-gift__band">
          <header className="rp-gift__top">
            <Link href="/landing2" className="rp-gift__brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-dp.svg"
                alt=""
                width={28}
                height={28}
                className="rp-gift__mark"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="Your Blueprint"
                width={140}
                height={29}
                className="rp-gift__logo"
              />
            </Link>

            <a
              href={SOCIAL_HREF}
              className="rp-gift__social"
              target="_blank"
              rel="noreferrer"
            >
              {SOCIAL_HANDLE}
              <span className="rp-gift__social-arrow" aria-hidden>
                ↗
              </span>
            </a>
          </header>

          <section className="rp-gift__stage" aria-label="Blueprint preview">
            <Landing2BlueprintPager className="rp-gift__pager" />
          </section>
        </div>

        <section className="rp-gift__copy">
          <div className="rp-gift__prose">
            <p>
              Your <strong>Personalized Creator Blueprint</strong> is ready. I
              put it together so you don’t have to guess what to post, who it’s
              for, or where to start.
            </p>
            <p>
              Flip through the pages — your identity, what fits you, and the{" "}
              <strong>next moves</strong> are all in here, in plain language.
            </p>
            <p>
              When you’re ready, download your copy and start with the first
              Next Move. That’s how you <strong>actually begin</strong>.
            </p>
          </div>

          <div className="rp-gift__actions rp-gift__actions--inline">
            <SoftCta
              onClick={() => void handleDownload()}
              disabled={downloadPhase === "loading"}
              className="rp-gift__cta"
            >
              {downloadLabel}
            </SoftCta>
            <SoftCta
              href="/landing2#pricing"
              variant="dark"
              className="rp-gift__cta"
            >
              Get your own →
            </SoftCta>
          </div>

          <p className="rp-gift__meta">Ready · Personalized for you</p>
        </section>
      </div>

      <div className="rp-gift__sticky" aria-label="Download actions">
        <SoftCta
          onClick={() => void handleDownload()}
          disabled={downloadPhase === "loading"}
          className="rp-gift__cta"
        >
          {downloadLabel}
        </SoftCta>
        <SoftCta
          href="/landing2#pricing"
          variant="dark"
          className="rp-gift__cta"
        >
          Get your own →
        </SoftCta>
      </div>
    </div>
  );
}
