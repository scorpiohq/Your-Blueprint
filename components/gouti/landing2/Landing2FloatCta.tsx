"use client";

import { useEffect, useState } from "react";
import SoftCta from "@/components/gouti/landing2/SoftCta";

/**
 * Basecamp-style sticky CTA — bottom-right on desktop, bottom-center on mobile.
 * Hidden until the visitor scrolls past #intro.
 */
export default function Landing2FloatCta({
  href,
  label = "Build my Blueprint →",
  afterSelector = "#intro",
}: {
  href: string;
  label?: string;
  /** Show only after this section has scrolled out of view upward. */
  afterSelector?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.querySelector(afterSelector);
    if (!target) return;

    const sync = () => {
      const bottom = target.getBoundingClientRect().bottom;
      setVisible(bottom < 0);
    };

    sync();

    const observer = new IntersectionObserver(sync, {
      threshold: [0, 0.01, 1],
    });
    observer.observe(target);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [afterSelector]);

  return (
    <div
      className={`l2-float-cta${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <SoftCta href={href} className="l2-float-cta__btn">
        {label}
      </SoftCta>
    </div>
  );
}
