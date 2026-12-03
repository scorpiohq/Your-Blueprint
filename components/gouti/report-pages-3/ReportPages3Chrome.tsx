"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import type { GoutiV2NavItem } from "@/components/gouti/v2/GoutiV2Header";
import Landing2BlogChrome from "@/components/gouti/landing2/Landing2BlogChrome";
import Landing2ReviewModal from "@/components/gouti/landing2/Landing2ReviewModal";
import ReportPages3Toolbar from "@/components/gouti/report-pages-3/ReportPages3Toolbar";
import ReportScaleFrame from "@/components/ReportScaleFrame";
import {
  DECK_STAGE_H,
  DECK_STAGE_W,
} from "@/app/gouti/report-pages-3/ReportPages3Deck";
import { downloadReportPdf } from "@/lib/client-download-report";
import { BLUEPRINT_GIFT_PROMPT } from "@/lib/blueprint-gift-prompt";

const REPORT_CARD_LEFT_PCT = ((240 + 71) / DECK_STAGE_W) * 100;
const BLUEPRINT_GIFT_SECTION_ID = "blueprint-gift";

const BLUEPRINT_LEAD = (
  <span className="l2-blueprint-lead">
    <span className="l2-blueprint-lead__line">
      Your Personalized Creator Blueprint is ready below,
    </span>
    <span className="l2-blueprint-lead__line">
      and we&apos;ve got a small gift for you too, check it out{" "}
      <a
        href={`#${BLUEPRINT_GIFT_SECTION_ID}`}
        className="l2-blueprint-lead__here"
      >
        here
      </a>
      ...
    </span>
  </span>
);

function BlueprintBriefSection({ firstName }: { firstName: string }) {
  return (
    <header
      className="l2-report-section-head l2-report-section-head--brief l2-report-section-head--before l2-report-section-head--align-deck"
    >
      <h2 className="l2-flow__beat-title">
        {firstName}, Your Blueprint is ready.
      </h2>
      <p className="l2-flow__beat-lead">
        Read the overview below first, then go straight to your{" "}
        <strong>Next Move.</strong>
      </p>
      <p className="l2-blueprint-brief__do">
        <strong>Do this now:</strong>
      </p>
      <ul className="l2-blueprint-brief__list">
        <li>- Download and save a copy so you don&apos;t lose it.</li>
        <li>- Start today. The planning is done, so it&apos;s time to act.</li>
      </ul>
      <p className="l2-blueprint-brief__close">
        <strong>A Blueprint only works if you do.</strong> Take the first step
        and you&apos;ll see how easy it is.
      </p>
    </header>
  );
}

function PromptCopyIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <rect
        x="9"
        y="9"
        width="11"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7 15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function BlueprintGiftPromptCard() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(BLUEPRINT_GIFT_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="l2-blueprint-gift__prompt-wrap">
      <div className="l2-blueprint-gift__prompt-card">
        <pre className="l2-blueprint-gift__prompt-text">
          {BLUEPRINT_GIFT_PROMPT}
        </pre>
        <button
          type="button"
          className="l2-blueprint-gift__copy"
          aria-label={copied ? "Copied" : "Copy prompt to clipboard"}
          onClick={() => void handleCopy()}
        >
          <PromptCopyIcon />
        </button>
      </div>
      {copied ? (
        <p className="l2-blueprint-gift__copied" role="status">
          Copied
        </p>
      ) : null}
    </div>
  );
}

function BlueprintGiftSection({
  firstName,
}: {
  firstName: string;
  submissionId?: string;
}) {
  return (
    <section
      id={BLUEPRINT_GIFT_SECTION_ID}
      className="l2-report-section-head l2-report-section-head--brief l2-report-section-head--after l2-blueprint-gift l2-report-section-head--align-deck"
      aria-labelledby={`${BLUEPRINT_GIFT_SECTION_ID}-title`}
    >
      <h2
        id={`${BLUEPRINT_GIFT_SECTION_ID}-title`}
        className="l2-flow__beat-title"
      >
        {firstName}, A little gift for you
      </h2>
      <p className="l2-blueprint-gift__p">
        I made this Prompt myself, just for you. It turns your Blueprint into a
        real plan.
      </p>
      <p className="l2-blueprint-gift__p">
        <strong>It works with any AI tool you already use:</strong>
      </p>
      <p className="l2-blueprint-gift__p">
        → ChatGPT, Claude, Perplexity, Google AI, whichever you like.
      </p>
      <p className="l2-blueprint-gift__p">
        My pick is <strong>Claude</strong>. It&apos;s really good at this kind of
        work.
      </p>
      <p className="l2-blueprint-brief__do l2-blueprint-gift__steps-title">
        <strong>It takes 3 steps:</strong>
      </p>
      <ol className="l2-blueprint-gift__steps">
        <li>
          <strong>Copy</strong> the Prompt below.
        </li>
        <li>
          <strong>Paste</strong> it into your AI, then upload your Blueprint
          with it.
        </li>
        <li>
          <strong>Hit send.</strong>
        </li>
      </ol>
      <p className="l2-blueprint-gift__p">
        <strong>That&apos;s it. Done.</strong>
      </p>
      <p className="l2-blueprint-brief__do">
        <strong>Here&apos;s your Prompt:</strong>
      </p>
      <BlueprintGiftPromptCard />
      <p className="l2-blueprint-gift__p">
        You have no excuse not to start now.
      </p>
      <p className="l2-blueprint-gift__p">
        One prompt. One real step. That&apos;s all today needs to be.
      </p>
      <p className="l2-blueprint-gift__p">
        <strong>Thank you for trusting me with this.</strong>
      </p>
      <p className="l2-blueprint-gift__sign">— Andy</p>
    </section>
  );
}

/** Intro CTAs — same size as newsletter Subscribe; wired to download + review. */
function BlueprintIntroCta({
  downloadLabel,
  downloadDisabled,
  onDownload,
  onShareReview,
  reviewShared,
}: {
  downloadLabel: string;
  downloadDisabled: boolean;
  onDownload: () => void;
  onShareReview: () => void;
  reviewShared: boolean;
}) {
  return (
    <div className="l2-newsletter l2-newsletter--cta-only">
      <div className="l2-newsletter__btns" role="group" aria-label="Blueprint actions">
        <button
          type="button"
          className="l2-newsletter__btn l2-newsletter__btn--fill"
          disabled={downloadDisabled}
          onClick={onDownload}
        >
          {downloadLabel}
        </button>
        <button
          type="button"
          className="l2-newsletter__btn l2-newsletter__btn--outline"
          onClick={onShareReview}
        >
          {reviewShared ? "Already shared" : "Share your thoughts"}
        </button>
      </div>
    </div>
  );
}

export default function ReportPages3Chrome({
  userName,
  submissionId,
  children,
  /** Use landing2 site header (GoutiV2Header) instead of Download/Open toolbar. */
  useSiteHeader = false,
  /**
   * `thankyou` — report-pages-3 Thank You intro (default).
   * `blog` — landing2 blog intro shell, badge “Blueprint” (/gouti/blueprint).
   */
  introVariant = "thankyou",
  initialReviewShared = false,
}: {
  userName: string;
  submissionId?: string;
  children: ReactNode;
  useSiteHeader?: boolean;
  introVariant?: "thankyou" | "blog";
  /** True when this submission already has a review saved. */
  initialReviewShared?: boolean;
}) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewShared, setReviewShared] = useState(initialReviewShared);
  const [downloadPhase, setDownloadPhase] = useState<
    "idle" | "loading" | "error"
  >("idle");

  const firstName = userName.trim().split(/\s+/)[0] || "there";
  const blogIntro = introVariant === "blog";

  async function handleDownload() {
    if (downloadPhase === "loading") return;
    setDownloadPhase("loading");
    try {
      await downloadReportPdf({ userName, submissionId });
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
        : blogIntro
          ? "Download Blueprint"
          : "Download";

  function scrollToReport() {
    document
      .getElementById("report-deck")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const blueprintHeaderNav = useMemo<GoutiV2NavItem[]>(
    () => [
      {
        key: "home",
        label: "Blueprint",
        href: "#blueprint",
        isActive: (_pathname, activeHash) =>
          activeHash === "" || activeHash === "blueprint",
      },
      {
        key: "gift",
        label: "Bonus Gift",
        href: `#${BLUEPRINT_GIFT_SECTION_ID}`,
        isActive: (_pathname, activeHash) =>
          activeHash === BLUEPRINT_GIFT_SECTION_ID,
      },
      {
        key: "share",
        label: reviewShared ? "Already shared" : "Share",
        onClick: () => setReviewOpen(true),
      },
    ],
    [reviewShared],
  );

  return (
    <Landing2BlogChrome
      showIntro
      badge={blogIntro ? "Your Blueprint" : "Thank You"}
      title="Thank You!"
      lead={blogIntro ? BLUEPRINT_LEAD : ""}
      showNudge={false}
      sideDecorPair={blogIntro ? "left-right" : "mirrored-right"}
      sideDecorMobileLeftMirror={Boolean(blogIntro)}
      sectionId={blogIntro ? "blueprint" : "report-ready"}
      {...(blogIntro
        ? {
            cta: (
              <BlueprintIntroCta
                downloadLabel={downloadLabel}
                downloadDisabled={downloadPhase === "loading"}
                onDownload={() => void handleDownload()}
                onShareReview={() => setReviewOpen(true)}
                reviewShared={reviewShared}
              />
            ),
            bandClassName: "l2-intro-band--blueprint",
          }
        : {
            cta: <></>,
            bandClassName: "l2-intro-band--report",
          })}
      footerVariant="slim"
      footerQuickLinks={!blogIntro}
      bodyClassName="l2-blog-band__body--report"
      {...(blogIntro
        ? {
            headerCtaLabel: "Download Blueprint →",
            headerCtaSoftVariant: "dark" as const,
            headerCtaOnClick: () => void handleDownload(),
          }
        : {
            headerCtaLabel: "Build my Blueprint →",
            headerCtaHref: "/#pricing",
          })}
      headerNavItems={
        blogIntro && useSiteHeader ? blueprintHeaderNav : undefined
      }
      headerBrandLinked={!(blogIntro && useSiteHeader)}
      {...(useSiteHeader
        ? {}
        : {
            header: (
              <ReportPages3Toolbar
                downloadLabel={downloadLabel}
                downloadDisabled={downloadPhase === "loading"}
                onDownload={() => void handleDownload()}
                onOpen={scrollToReport}
              />
            ),
          })}
    >
      <div
        className={`l2-report-shell${blogIntro ? " l2-report-shell--blog" : ""}`}
        id="report-deck"
        style={
          {
            "--report-deck-text-inset": `${REPORT_CARD_LEFT_PCT}%`,
          } as CSSProperties
        }
      >
        {blogIntro ? (
          <hr className="l2-blueprint-divider" aria-hidden="true" />
        ) : null}
        {blogIntro ? (
          <BlueprintBriefSection firstName={firstName} />
        ) : (
          <header className="l2-report-section-head l2-report-section-head--align-deck">
            <h2 className="l2-flow__beat-title">
              {firstName}, Your Blueprint is ready.
            </h2>
            <p className="l2-flow__beat-lead">
              I’ve added a detailed overview below. Read it first, then start
              with your Next Move.
            </p>
          </header>
        )}

        <ReportScaleFrame
          designWidth={DECK_STAGE_W}
          designHeight={DECK_STAGE_H}
        >
          {children}
        </ReportScaleFrame>

        {blogIntro ? (
          <BlueprintGiftSection
            firstName={firstName}
            submissionId={submissionId}
          />
        ) : null}

        {!blogIntro ? (
          <div className="l2-report-steps-after" id="report-actions">
            <div
              className="l2-report-steps"
              role="group"
              aria-label="Report actions"
            >
              <button
                type="button"
                className="l2-soft-cta l2-soft-cta--brand l2-report-steps__btn"
                disabled={downloadPhase === "loading"}
                onClick={() => void handleDownload()}
              >
                {downloadLabel}
              </button>
              <button
                type="button"
                className="l2-soft-cta l2-soft-cta--dark l2-report-steps__btn"
                onClick={() => setReviewOpen(true)}
              >
                {reviewShared ? "Already shared" : "Share your thoughts"}
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <Landing2ReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        submissionId={submissionId}
        alreadyShared={reviewShared}
        onShared={() => setReviewShared(true)}
      />
    </Landing2BlogChrome>
  );
}
