"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

function DownArrows() {
  return (
    <svg
      className="landing-story__down-arrows landing-story__down-arrows--you"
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

/** Top → bottom (left then right within each band) — stagger order */
const ORBITS = [
  {
    place: "n",
    lines: [
      "I want to start on social media,",
      "but I don't know where to begin.",
    ] as const,
  },
  {
    place: "nw",
    lines: [
      "I have ideas,",
      "but I can't turn them into a plan.",
    ] as const,
  },
  {
    place: "ne",
    lines: [
      "I have skills,",
      "but I don't know what to do with them.",
    ] as const,
  },
  {
    place: "w",
    lines: [
      "I don't know which niche",
      "would work best for me.",
    ] as const,
  },
  {
    place: "e",
    lines: [
      "I wanted to start earlier,",
      "but I never got the clarity.",
    ] as const,
  },
  {
    place: "sw",
    lines: [
      "I have the motivation,",
      "but I can't tell what's missing.",
    ] as const,
  },
  {
    place: "se",
    lines: [
      "I'm not sure social media",
      "will even work for me.",
    ] as const,
  },
  {
    place: "s",
    lines: [
      "I don't struggle with consistency.",
      "I just don't know what to be consistent about.",
    ] as const,
  },
] as const;

const CORE_WAVE_MS = 280;
const ORBIT_STAGGER_MS = 120;

/**
 * YOU!! cloud — layout is a ring; reveal cascades top → bottom on scroll-in.
 */
export default function LandingStoryYouCloud() {
  const ref = useRef<HTMLDivElement>(null);
  const [coreIn, setCoreIn] = useState(false);
  const [orbitsIn, setOrbitsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setCoreIn(true);
        io.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!coreIn) return;
    const id = window.setTimeout(() => setOrbitsIn(true), CORE_WAVE_MS);
    return () => window.clearTimeout(id);
  }, [coreIn]);

  return (
    <div
      ref={ref}
      className={`landing-story__you-cloud${coreIn ? " is-core-in" : ""}${orbitsIn ? " is-orbits-in" : ""}`}
      aria-label="This is you"
    >
      {ORBITS.map((item, i) => (
        <p
          key={item.place}
          className={`landing-story__orbit landing-story__orbit--${item.place}`}
          style={
            {
              "--orbit-i": i,
              "--orbit-stagger": `${ORBIT_STAGGER_MS}ms`,
            } as CSSProperties
          }
        >
          <span className="landing-story__orbit-line">{item.lines[0]}</span>
          <span className="landing-story__orbit-line">{item.lines[1]}</span>
        </p>
      ))}

      <div className="landing-story__you-core">
        <DownArrows />
        <p className="landing-story__gotchu">YOU!!</p>
      </div>
    </div>
  );
}
