"use client";

import { useState } from "react";
import {
  Stars,
  additionalTestimonials,
  testimonials,
} from "@/components/testimonial-data";
import { Reveal } from "@/components/gouti/Reveal";

const ALL = [...testimonials, ...additionalTestimonials];
const TOP_AUTHORS = ["Selimhan Ergören", "Tuan Rifky"] as const;
const MOBILE_PREVIEW = 4;

const ROW_TOP = TOP_AUTHORS.map(
  (name) => ALL.find((item) => item.author === name)!,
);

const REST = ALL.filter(
  (item) =>
    !TOP_AUTHORS.includes(item.author as (typeof TOP_AUTHORS)[number]),
).slice(0, 6);

const ROW_MID = REST.slice(0, 3);
const ROW_BOT = REST.slice(3, 6);
const GRID_REVIEWS = [...ROW_TOP, ...ROW_MID, ...ROW_BOT];

function ReviewsBadge() {
  return (
    <span className="l2-reviews__badge">
      <svg
        className="l2-reviews__badge-mark"
        viewBox="0 0 520 92"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
          fill="rgb(255, 201, 64)"
        />
      </svg>
      <span className="l2-reviews__badge-text">Reviews</span>
    </span>
  );
}

function ReviewItem({
  item,
  hiddenOnMobile,
}: {
  item: (typeof GRID_REVIEWS)[number];
  hiddenOnMobile?: boolean;
}) {
  return (
    <li
      className={`l2-reviews__item${hiddenOnMobile ? " l2-reviews__item--mobile-hidden" : ""}`}
    >
      <Stars />
      <blockquote className="l2-reviews__quote">{item.quote}</blockquote>
      <p className="l2-reviews__author">
        {item.author}, {item.company}
      </p>
    </li>
  );
}

/**
 * Basecamp-style reviews for /landing2 —
 * explicit 2 (centered) → 3 → 3 rows.
 * On stacked (small) screens: show 4, then Show More…
 */
export default function Landing2Reviews() {
  const [expanded, setExpanded] = useState(false);
  const hideExtra = !expanded;

  const isHidden = (index: number) => hideExtra && index >= MOBILE_PREVIEW;

  return (
    <section className="l2-reviews" id="reviews" aria-label="Reviews">
      <div className="l2-reviews__inner">
        <Reveal className="l2-reviews__intro">
          <ReviewsBadge />
          <h2 className="l2-reviews__title">
            <span className="l2-reviews__title-line">
              They were stuck like you.
            </span>
            <span className="l2-reviews__title-line">
              Here&apos;s what they said.
            </span>
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="l2-reviews__rows">
            <ul className="l2-reviews__row l2-reviews__row--pair">
              {ROW_TOP.map((item, i) => (
                <ReviewItem
                  key={`${item.author}-${item.company}`}
                  item={item}
                  hiddenOnMobile={isHidden(i)}
                />
              ))}
            </ul>
            <ul className="l2-reviews__row l2-reviews__row--trio">
              {ROW_MID.map((item, i) => (
                <ReviewItem
                  key={`${item.author}-${item.company}`}
                  item={item}
                  hiddenOnMobile={isHidden(ROW_TOP.length + i)}
                />
              ))}
            </ul>

            {hideExtra ? (
              <div className="l2-reviews__more">
                <button
                  type="button"
                  className="l2-reviews__more-btn"
                  onClick={() => setExpanded(true)}
                  aria-expanded={false}
                >
                  Show More…
                </button>
              </div>
            ) : null}

            <ul
              className={`l2-reviews__row l2-reviews__row--trio${hideExtra ? " l2-reviews__row--mobile-rest" : ""}`}
            >
              {ROW_BOT.map((item, i) => (
                <ReviewItem
                  key={`${item.author}-${item.company}`}
                  item={item}
                  hiddenOnMobile={isHidden(
                    ROW_TOP.length + ROW_MID.length + i,
                  )}
                />
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
