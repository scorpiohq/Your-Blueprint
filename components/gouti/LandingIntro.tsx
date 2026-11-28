"use client";

import type { ReactNode } from "react";
import DrawablyCta from "@/components/gouti/v2/DrawablyCta";
import { Reveal } from "@/components/gouti/Reveal";

function CursorTag({
  className,
  color,
  label,
  tip = "left",
}: {
  className?: string;
  color: string;
  label: string;
  /** Which side the pointer sits on relative to the name tag */
  tip?: "left" | "right";
}) {
  return (
    <div
      className={`landing-intro__cursor landing-intro__cursor--tip-${tip} ${className ?? ""}`}
      aria-hidden
    >
      <svg
        className="landing-intro__cursor-ptr"
        viewBox="0 0 32 36"
        width="28"
        height="32"
        fill="none"
      >
        <path
          d="M5.2 3.1c-.55-.35-1.25.12-1.15.78L7.6 28.6c.12.72 1.05.96 1.55.38l5.05-5.85 6.7 9.35c.38.53 1.15.55 1.55.05l2.05-2.55c.4-.5.3-1.25-.22-1.58l-6.95-4.35 7.35-1.55c.72-.15.95-1.08.4-1.5L5.2 3.1Z"
          fill={color}
          stroke="#111"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="landing-intro__cursor-tag"
        style={{ backgroundColor: color }}
      >
        {label}
      </span>
    </div>
  );
}

function HighlighterMark() {
  return (
    <svg
      className="landing-intro__title-mark"
      viewBox="0 0 520 92"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
        fill="#c6ef8a"
      />
    </svg>
  );
}

function Doodles() {
  return (
    <div className="landing-intro__doodles" aria-hidden>
      <svg className="landing-intro__doodle landing-intro__doodle--1" viewBox="0 0 40 40" fill="none">
        <path d="M6 22c6-12 16-14 22-6" stroke="#8fd4a8" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--2" viewBox="0 0 36 36" fill="none">
        <path d="M8 10c8 2 14 10 10 18" stroke="#f3a7bc" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--3" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" fill="#8ec5f2" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--4" viewBox="0 0 40 24" fill="none">
        <path d="M4 14h28" stroke="#f0a56a" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--5" viewBox="0 0 36 36" fill="none">
        <path d="M8 24c8-10 18-8 22 2" stroke="#b9a0e8" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--6" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3.5" fill="#f2c94c" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--7" viewBox="0 0 36 36" fill="none">
        <path d="M10 8c2 10 12 14 18 8" stroke="#8fd4a8" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--8" viewBox="0 0 32 20" fill="none">
        <path d="M4 10h22" stroke="#f3a7bc" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <svg className="landing-intro__doodle landing-intro__doodle--9" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="4" fill="#8ec5f2" opacity="0.85" />
      </svg>
    </div>
  );
}

function TrialArrow() {
  return (
    <svg
      className="landing-intro__nudge-arrow"
      viewBox="0 0 90 64"
      fill="none"
      aria-hidden
    >
      {/* Curve from near the copy up-left into the CTA */}
      <path
        d="M78 52C66 48 48 36 34 22 26 14 18 8 8 6"
        stroke="#9b8fe0"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <path
        d="M18 3.5L6.5 5.5 12 15"
        stroke="#9b8fe0"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Shared text-arrows: small screens use text-arrow, larger use text-arrow2. */
function TextArrows() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="landing-intro__nudge-arrow landing-intro__nudge-arrow--sm"
        src="/text-arrow.svg"
        alt=""
        width={76}
        height={72}
        aria-hidden
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="landing-intro__nudge-arrow landing-intro__nudge-arrow--lg"
        src="/text-arrow2.svg"
        alt=""
        width={87}
        height={51}
        aria-hidden
      />
    </>
  );
}

/** Curved stroke + solid tip, pointing down (report page nudge). */
function DownFilledArrow() {
  return (
    <svg
      className="landing-intro__nudge-arrow landing-intro__nudge-arrow--down-filled"
      viewBox="0 0 56 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M14 6c6 10 18 22 20 34 1.2 7.2-1.2 14.5-4 22"
        stroke="#FFA126"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M22 52.5 30.5 65.5 42 50.5Z" fill="#FFA126" />
    </svg>
  );
}

function Heart() {
  return (
    <svg
      className="landing-intro__heart"
      viewBox="0 0 28 26"
      fill="none"
      aria-hidden
    >
      <path
        d="M14 23s-9.2-5.8-11.4-11.2C1.2 8.2 3.2 4.4 7 4c2.2-.2 4 .9 5 2.4C13 4.9 14.8 3.8 17 4c3.8.4 5.8 4.2 4.4 7.8C19.2 17.2 14 23 14 23Z"
        fill="#ef6b6b"
        stroke="#111"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Soft /landing — airy whiteboard intro between story & how-it-works.
 * /landing2 can swap cursors+doodles for left/right side decor SVGs.
 */
function BadgeMark() {
  return (
    <svg
      className="l2-flow__badge-mark"
      viewBox="0 0 520 92"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
        fill="rgb(255, 201, 64)"
      />
    </svg>
  );
}

export default function LandingIntro({
  ctaHref = "/#pricing",
  sideDecor = false,
  sideDecorPair = "left-right",
  sideDecorMobileLeftMirror = false,
  showDecor = true,
  title = "Your Blueprint",
  badge,
  lead,
  cta,
  showNudge = true,
  nudgeCopy = "Takes under 2 minutes",
  showNudgeHeart = true,
  nudgeArrow = "default",
  sectionId = "intro",
}: {
  ctaHref?: string;
  /** When true: hide cursors/doodles, show left/right decor SVGs (landing2). */
  sideDecor?: boolean;
  /**
   * `mirrored-right` = right-decor on both sides; left copy flipped for symmetry
   * (report thank-you page).
   */
  sideDecorPair?: "left-right" | "mirrored-right";
  /** On narrow viewports only: swap left-decor for mirrored right-decor. */
  sideDecorMobileLeftMirror?: boolean;
  /** When false: no side decor, cursors, or doodles. */
  showDecor?: boolean;
  title?: ReactNode;
  /** Optional yellow highlighter badge above the title (landing2 beat style). */
  badge?: string;
  /** Optional gray subheadline under the title. */
  lead?: ReactNode;
  /** Replace the default Get started CTA (e.g. newsletter form). */
  cta?: ReactNode;
  /** Hide the arrow + nudge copy beside the CTA. */
  showNudge?: boolean;
  /** Nudge line next to the arrow. */
  nudgeCopy?: string;
  /** Show the red heart after the nudge copy. */
  showNudgeHeart?: boolean;
  /** `down-filled` = solid tip pointing at content below (report page). */
  nudgeArrow?: "default" | "down-filled";
  /** Section id (default `intro`). */
  sectionId?: string;
}) {
  return (
    <section
      id={sectionId}
      className="landing-intro"
      aria-label="Introduction"
    >
      <div className="landing-intro__canvas">
        <Reveal className="landing-intro__stage">
          {showDecor ? (
            sideDecor ? (
              sideDecorPair === "mirrored-right" ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="landing-intro__side landing-intro__side--left landing-intro__side--mirror-right"
                    src="/right-decor.svg"
                    alt=""
                    width={296}
                    height={216}
                    aria-hidden
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="landing-intro__side landing-intro__side--right"
                    src="/right-decor.svg"
                    alt=""
                    width={296}
                    height={216}
                    aria-hidden
                  />
                </>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="landing-intro__side landing-intro__side--left landing-intro__side--left-original"
                    src="/left-decor.svg"
                    alt=""
                    width={151}
                    height={225}
                    aria-hidden
                  />
                  {sideDecorMobileLeftMirror ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      className="landing-intro__side landing-intro__side--left landing-intro__side--mirror-right landing-intro__side--left-mirror-mobile"
                      src="/right-decor.svg"
                      alt=""
                      width={296}
                      height={216}
                      aria-hidden
                    />
                  ) : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="landing-intro__side landing-intro__side--right"
                    src="/right-decor.svg"
                    alt=""
                    width={296}
                    height={216}
                    aria-hidden
                  />
                </>
              )
            ) : (
              <>
                <CursorTag
                  className="landing-intro__cursor--a"
                  color="#f0a060"
                  label="you"
                />
                <CursorTag
                  className="landing-intro__cursor--b"
                  color="#7eb6f2"
                  label="creator"
                  tip="right"
                />
                <Doodles />
              </>
            )
          ) : null}

          <div className="landing-intro__center">
            {badge ? (
              <span className="l2-flow__badge landing-intro__badge">
                <BadgeMark />
                <span className="l2-flow__badge-text">{badge}</span>
              </span>
            ) : null}

            <h2 className="landing-intro__title">
              <HighlighterMark />
              <span className="landing-intro__title-text">{title}</span>
            </h2>

            {lead ? (
              <p className="l2-flow__beat-lead landing-intro__lead">{lead}</p>
            ) : null}

            <div className="landing-intro__cta-wrap">
              {cta !== undefined ? (
                cta
              ) : (
                <DrawablyCta href={ctaHref}>Get started →</DrawablyCta>
              )}

              {showNudge ? (
                <div className="landing-intro__nudge" aria-hidden>
                  {nudgeArrow === "down-filled" ? (
                    <DownFilledArrow />
                  ) : sideDecor ? (
                    <TextArrows />
                  ) : (
                    <TrialArrow />
                  )}
                  <p className="landing-intro__nudge-copy">{nudgeCopy}</p>
                  {showNudgeHeart ? <Heart /> : null}
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
