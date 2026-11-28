"use client";

import type { ReactNode } from "react";
import GoutiV2HeroTitle from "@/components/gouti/v2/GoutiV2HeroTitle";

function CursorTag({
  className,
  color,
  label,
  tip = "left",
}: {
  className?: string;
  color: string;
  label: string;
  tip?: "left" | "right";
}) {
  return (
    <div
      className={`l2-hero__cursor l2-hero__cursor--tip-${tip} ${className ?? ""}`}
      aria-hidden
    >
      <svg
        className="l2-hero__cursor-ptr"
        viewBox="0 0 32 36"
        width="24"
        height="28"
        fill="none"
      >
        <path
          d="M5.2 3.1c-.55-.35-1.25.12-1.15.78L7.6 28.6c.12.72 1.05.96 1.55.38l5.05-5.85 6.7 9.35c.38.53 1.15.55 1.55.05l2.05-2.55c.4-.5.3-1.25-.22-1.58l-6.95-4.35 7.35-1.55c.72-.15.95-1.08.4-1.5L5.2 3.1Z"
          fill={color}
          stroke="#1e1e2f"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
      <span className="l2-hero__cursor-tag" style={{ backgroundColor: color }}>
        {label}
      </span>
    </div>
  );
}

/** Tight doodle cluster beside the title — Excalidraw+ composition */
function TitleDoodles() {
  return (
    <div className="l2-hero__doodles" aria-hidden>
      <svg className="l2-hero__doodle l2-hero__doodle--1" viewBox="0 0 48 28" fill="none">
        <path
          d="M4 18c8-12 18-14 28-6 4 3 8 8 12 6"
          stroke="#8fd4a8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--2" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="6.5" stroke="#f3a7bc" strokeWidth="3" />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--3" viewBox="0 0 36 16" fill="none">
        <path d="M3 8h28" stroke="#f0a060" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--4" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="5" fill="#7eb6f2" />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--5" viewBox="0 0 40 28" fill="none">
        <path
          d="M6 20c7-10 16-12 24-4"
          stroke="#c6a8f0"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--6" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="3.5" fill="#f2c94c" />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--7" viewBox="0 0 32 14" fill="none">
        <path d="M3 7h24" stroke="#8fd4a8" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <svg className="l2-hero__doodle l2-hero__doodle--8" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="4" fill="#f3a7bc" opacity="0.9" />
      </svg>
    </div>
  );
}

function ScrollArrow() {
  return (
    <svg
      className="l2-hero__scroll-icon"
      viewBox="0 0 48 64"
      fill="none"
      aria-hidden
    >
      <path
        d="M24 6c1.2 8 1.4 18 0.4 28-.4 4.2-1.2 9.5-2.2 14.5"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M10 36c6 8 11 14 14 18 3.2-4.2 8.5-10.5 14-18"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Excalidraw+-style hero for /landing2 —
 * one centered composition; doodles + cursors orbit the content.
 */
export default function Landing2Hero({
  ctaHref,
  primaryCta,
  socialProof,
}: {
  ctaHref: string;
  primaryCta: ReactNode;
  socialProof: ReactNode;
}) {
  return (
    <section id="hero" className="l2-hero" aria-label="Hero">
      <div className="l2-hero__stage">
        <CursorTag
          className="l2-hero__cursor--a"
          color="#f0a060"
          label="you"
        />
        <CursorTag
          className="l2-hero__cursor--b"
          color="#7eb6f2"
          label="creator"
          tip="right"
        />
        <CursorTag
          className="l2-hero__cursor--c"
          color="#c6a8f0"
          label="starter"
        />
        <CursorTag
          className="l2-hero__cursor--d"
          color="#8fd4a8"
          label="builder"
          tip="right"
        />

        <div className="l2-hero__inner">
          <p className="l2-hero__eyebrow">• YOUR PERSONALIZED BLUEPRINT</p>

          <div className="l2-hero__title-wrap">
            <TitleDoodles />
            <h1 className="l2-hero__title">
              <GoutiV2HeroTitle
                as="span"
                id="landing2-hero-title"
                className="l2-hero__title-reveal"
                lineClassName="l2-hero__title-line"
                lines={[
                  "You want to start on Social Media,",
                  "But you don't know how to...",
                ]}
              />
              <svg
                className="l2-hero__mark"
                viewBox="0 0 520 92"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
                  fill="rgba(168, 156, 245, 0.38)"
                />
              </svg>
            </h1>
          </div>

          <p className="l2-hero__sub">
            Answer 18 simple questions about you, and get a personalized
            Blueprint that tells you exactly where to start.
          </p>

          <div className="l2-hero__cta">{primaryCta}</div>

          <p className="l2-hero__social">{socialProof}</p>
        </div>
      </div>

      <a
        href={ctaHref.startsWith("#") ? ctaHref : "#intro"}
        className="l2-hero__scroll"
        aria-label="Scroll to learn more"
      >
        <ScrollArrow />
      </a>
    </section>
  );
}
