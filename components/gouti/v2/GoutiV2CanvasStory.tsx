import type { ReactNode } from "react";
import GoutiV2PlatformMock from "@/components/gouti/v2/GoutiV2PlatformMock";

/**
 * Storyboard inside the dotted canvas — empathy → turn → 3 steps → Blueprint tease.
 * Hand copy: Playpen Sans Deva · Bold display: Goldy Burst
 */

const PAINS = [
  "Don't know how to Start",
  "Don't know What to Post",
  "Don't know what to Create",
  "Don't know What my Niche is…",
  "Don't know where to Start",
  "Don't know even the first step",
  "I have ideas and motivation, still not sure what to do",
  "Don't know if people will like this or not",
] as const;

/** Short curved marker arrow → photo (matches “This is YOU!” ref) */
function ArrowToYou() {
  return (
    <svg
      className="gouti-v2-canvas__doodle-arrow"
      viewBox="0 0 56 40"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 10c10 2 22 14 34 22"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 28l12 6-2-12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Three blue marker arrows into I GOTCHU */
function DownArrows() {
  return (
    <svg
      className="gouti-v2-canvas__down-arrows"
      viewBox="0 0 120 42"
      fill="none"
      aria-hidden
    >
      <path
        d="M22 6l10 26M26 26l6 6 8-4"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 4v28M54 26l6 8 6-8"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 6l-10 26M94 26l-6 6-8-4"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sketchy double !! marks (not megaphones) */
function BangPair({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 40"
      fill="none"
      aria-hidden
    >
      <path
        d="M11 4c1.2 0 2.2 1 2 2.4L11.2 26c-.15 1.1-1.1 1.9-2.2 1.9-1.15 0-2.1-.85-2.2-2L5.2 6.5C5 5.2 6 4 7.4 4H11Z"
        stroke="#111"
        strokeWidth="1.6"
        fill="#111"
      />
      <circle cx="9.2" cy="34" r="2.6" fill="#111" />
      <path
        d="M27 7c1.1 0 2 .9 1.85 2.1l-1.5 18.2c-.12.95-.95 1.65-1.9 1.65-.98 0-1.8-.72-1.92-1.7L22.2 9.2C22 7.95 22.95 7 24.2 7H27Z"
        stroke="#111"
        strokeWidth="1.5"
        fill="#111"
        opacity="0.92"
      />
      <circle cx="25.2" cy="35.2" r="2.2" fill="#111" />
      <path
        d="M8 8l2 16M25 10l-1.2 14"
        stroke="#fff"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

function HandsSign({ children }: { children: ReactNode }) {
  return (
    <div className="gouti-v2-canvas__sign">
      <div className="gouti-v2-canvas__sign-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gouti-v2-canvas__sign-art"
          src="/hands-holding-sheet.jpg"
          alt=""
          width={720}
          height={720}
        />
        <div className="gouti-v2-canvas__sign-board">{children}</div>
      </div>
    </div>
  );
}

function StepMock({ label }: { label: string }) {
  return (
    <div className="gouti-v2-canvas__mock" aria-hidden>
      <div className="gouti-v2-canvas__mock-bar">
        <span />
        <span />
        <span />
      </div>
      <p className="gouti-v2-canvas__mock-label">{label}</p>
      <div className="gouti-v2-canvas__mock-row" />
      <div className="gouti-v2-canvas__mock-row gouti-v2-canvas__mock-row--short" />
      <div className="gouti-v2-canvas__mock-opts">
        <span />
        <span />
        <span />
      </div>
      <div className="gouti-v2-canvas__mock-btn">OK</div>
    </div>
  );
}

const STEPS = [
  {
    n: "1",
    title: "Answer Questions",
    sub: "Simple 18 questions…",
    body: "About you, your strengths, what you care about, and where you want to go — no jargon, just you.",
    mock: "platform" as const,
    flip: false,
  },
  {
    n: "2",
    title: "System Gets to Work",
    sub: "Behind the scenes…",
    body: "We read your answers, map strengths and gaps, and find the clearest starting lane for you.",
    mock: "Building…",
    flip: true,
  },
  {
    n: "3",
    title: "You Get Your Blueprint",
    sub: "Your exact starting point…",
    body: "A personalized Creator Blueprint — what to do first, what to ignore, and how to begin with clarity.",
    mock: "Your Blueprint",
    flip: false,
  },
] as const;

export default function GoutiV2CanvasStory() {
  return (
    <div className="gouti-v2-canvas">
      <div className="gouti-v2-canvas__you">
        <div className="gouti-v2-canvas__you-left">
          <p className="gouti-v2-canvas__hand">This is YOU!</p>
          <ArrowToYou />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gouti-v2-canvas__you-photo"
          src="/avatars/marcus-webb.webp"
          alt=""
          width={120}
          height={140}
        />
        <p className="gouti-v2-canvas__hand gouti-v2-canvas__you-right">
          who wants to Start
          <br />
          his journey on Social Media.
        </p>
      </div>

      <p className="gouti-v2-canvas__but">BUT!!</p>
      <ul className="gouti-v2-canvas__pains">
        {PAINS.map((item) => (
          <li key={item}>
            <span className="gouti-v2-canvas__check" aria-hidden>
              [ ]
            </span>
            {item}
          </li>
        ))}
      </ul>

      <div className="gouti-v2-canvas__gotchu-wrap">
        <DownArrows />
        <p className="gouti-v2-canvas__gotchu">I GOTCHU!</p>
      </div>

      <div className="gouti-v2-canvas__no-buy">
        <BangPair className="gouti-v2-canvas__bang gouti-v2-canvas__bang--left" />
        <p className="gouti-v2-canvas__no-buy-copy">
          <span className="gouti-v2-canvas__no-buy-line">
            and, NO! You don&apos;t have to Buy $499 Course, or
          </span>
          <span className="gouti-v2-canvas__no-buy-line">
            even You don&apos;t have to Get a 1-1 Mentorship for $999
          </span>
        </p>
        <BangPair className="gouti-v2-canvas__bang gouti-v2-canvas__bang--right" />
      </div>

      <HandsSign>
        <span className="gouti-v2-canvas__sign-title">YOU JUST HAVE TO...</span>
        <span className="gouti-v2-canvas__sign-note">
          (I worked hard enough! so you don&apos;t have to...)
        </span>
      </HandsSign>

      <ol className="gouti-v2-canvas__steps">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className={`gouti-v2-canvas__step${step.flip ? " is-flip" : ""}`}
          >
            <div className="gouti-v2-canvas__step-copy">
              <p className="gouti-v2-canvas__step-num">
                <span>{step.n}</span> {step.title}
              </p>
              <p className="gouti-v2-canvas__step-sub">{step.sub}</p>
              <p className="gouti-v2-canvas__step-body">{step.body}</p>
            </div>
            {step.mock === "platform" ? (
              <GoutiV2PlatformMock />
            ) : (
              <StepMock label={step.mock} />
            )}
          </li>
        ))}
      </ol>

      <HandsSign>
        <span className="gouti-v2-canvas__sign-title gouti-v2-canvas__sign-title--sm">
          THAT&apos;S HOW BLUEPRINT WILL LOOK LIKE
        </span>
      </HandsSign>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="gouti-v2-canvas__peek"
        src="/landing-report-peek-880.webp"
        alt="Preview of a personalized Creator Blueprint"
        width={880}
        height={560}
      />
    </div>
  );
}
