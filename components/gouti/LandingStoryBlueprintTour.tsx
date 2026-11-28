"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const CALLOUTS = [
  {
    n: 1,
    title: "Your Creative Direction",
    body: "Finally, know what to create and share.",
    place: "tr",
  },
  {
    n: 2,
    title: "Why It Fits You",
    body: "Know why that direction fits you perfectly.",
    place: "ul",
  },
  {
    n: 3,
    title: "Your Hidden Strengths",
    body: "Discover what makes you different.",
    place: "ml",
  },
  {
    n: 4,
    title: "What's Holding You Back",
    body: "Find what's keeping you stuck.",
    place: "mr",
  },
  {
    n: 5,
    title: "Your Action Plan",
    body: "Know exactly what to do next.",
    place: "bl",
  },
] as const;

/** Blueprint settles, then callouts cascade. */
const CALLOUT_WAVE_MS = 720;
const CALLOUT_STAGGER_MS = 110;

function CalloutCard({
  n,
  title,
  body,
}: {
  n: number;
  title: string;
  body: string;
}) {
  return (
    <article className="landing-story__callout">
      <span className="landing-story__callout-num" aria-hidden>
        {n}
      </span>
      <div className="landing-story__callout-copy">
        <p className="landing-story__callout-title">{title}</p>
        <p className="landing-story__callout-body">{body}</p>
      </div>
    </article>
  );
}

/**
 * Blueprint stack first on scroll, then optional callouts cascade in.
 * Callout copy kept always so we can restore tags on /landing2 later.
 */
export default function LandingStoryBlueprintTour({
  showCallouts = true,
}: {
  showCallouts?: boolean;
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [stackIn, setStackIn] = useState(false);
  const [calloutsIn, setCalloutsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStackIn(true);
        io.disconnect();
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!stackIn || !showCallouts) return;
    const id = window.setTimeout(() => setCalloutsIn(true), CALLOUT_WAVE_MS);
    return () => window.clearTimeout(id);
  }, [stackIn, showCallouts]);

  return (
    <div
      ref={ref}
      className={`landing-story__tour${stackIn ? " is-stack-in" : ""}${showCallouts && calloutsIn ? " is-callouts-in" : ""}${showCallouts ? "" : " landing-story__tour--solo"}`}
    >
      <div className="landing-story__tour-frame">
        <div className="landing-story__tour-stack-wrap">
          <div className="landing-story__blueprint-stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blueprint.webp"
              alt=""
              width={2356}
              height={3525}
              className="landing-story__blueprint landing-story__blueprint--back"
              aria-hidden
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blueprint.webp"
              alt="Sample Personalized Creator Blueprint"
              width={2356}
              height={3525}
              className="landing-story__blueprint landing-story__blueprint--front"
            />
          </div>
        </div>

        {/* ARCHIVED callouts (restore with showCallouts): Creative Direction, Why It Fits You, Hidden Strengths, Holding You Back, Action Plan */}
        {showCallouts
          ? CALLOUTS.map((item, i) => (
              <div
                key={item.n}
                className={`landing-story__callout-slot landing-story__callout-slot--${item.place}`}
                style={
                  {
                    "--callout-i": i,
                    "--callout-stagger": `${CALLOUT_STAGGER_MS}ms`,
                  } as CSSProperties
                }
              >
                <CalloutCard n={item.n} title={item.title} body={item.body} />
              </div>
            ))
          : null}
      </div>
    </div>
  );
}
