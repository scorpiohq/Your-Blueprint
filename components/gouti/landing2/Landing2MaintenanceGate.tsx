"use client";

import { useEffect, useId, useState } from "react";

function TitleMark() {
  return (
    <svg
      className="l2-maint-gate__title-mark"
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

/**
 * Homepage maintenance wall — 2s delay, non-dismissible, minimal card.
 */
export default function Landing2MaintenanceGate() {
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="l2-blog-join l2-blog-join--no-dismiss l2-blog-join--maintenance"
      role="presentation"
    >
      <div
        className="l2-blog-join__backdrop l2-blog-join__backdrop--block"
        aria-hidden
      />

      <div
        className="l2-blog-join__shell"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="l2-maint-gate__panel l2-intro-band l2-intro-band--newsletter">
          <h2
            id={titleId}
            className="l2-maint-gate__title l2-maint-gate__title-line l2-maint-gate__title-line--highlight"
          >
            <TitleMark />
            <span className="l2-maint-gate__title-text">Work in Progress</span>
          </h2>
        </div>
      </div>
    </div>
  );
}