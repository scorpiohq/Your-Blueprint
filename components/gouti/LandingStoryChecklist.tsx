"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const POINTS = [
  "You don't know where to start.",
  "You don't know what to post.",
  "You haven't figured out your niche yet.",
  "You have ideas, but don't know which ones to pursue.",
  "Everyone has different advice, and you don't know what to follow.",
  "You've watched countless videos, but still don't have a plan.",
  "You keep researching instead of actually starting.",
  "You worry whether people will care about what you create.",
  "You don't know which platform is right for you.",
  "You have the motivation to start, but no clear direction.",
] as const;

function CheckBox() {
  return (
    <svg
      className="landing-story__check"
      viewBox="0 0 22 22"
      width="22"
      height="22"
      aria-hidden
    >
      <rect
        x="2.5"
        y="2.5"
        width="17"
        height="17"
        rx="2.2"
        ry="2.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-2 11 11)"
      />
    </svg>
  );
}

/**
 * Storytelling pain points — appear one-by-one on scroll into view.
 */
export default function LandingStoryChecklist() {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.22, rootMargin: "0px 0px -6% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul
      ref={ref}
      className={`landing-story__points${active ? " is-active" : ""}`}
      aria-label="Common stuck points"
    >
      {POINTS.map((text, i) => (
        <li
          key={text}
          className="landing-story__point"
          style={{ "--story-i": i } as CSSProperties}
        >
          <CheckBox />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
