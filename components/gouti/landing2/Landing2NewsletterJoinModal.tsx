"use client";

import { useEffect, useId, useState } from "react";
import LandingIntro from "@/components/gouti/LandingIntro";
import NewsletterOptIn from "@/components/gouti/landing2/NewsletterOptIn";

export type Landing2NewsletterJoinModalProps = {
  /** Delay before the modal opens. */
  delayMs?: number;
  /** Backdrop click, Escape, and close control. */
  dismissible?: boolean;
  subscribeSource?: string;
  sectionId?: string;
  /** When set, dismiss or successful subscribe never show this modal again (localStorage). */
  persistKey?: string;
};

function readPersisted(key: string) {
  try {
    return window.localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writePersisted(key: string) {
  try {
    window.localStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
}

/**
 * Newsletter join overlay — shared by blog popup and homepage gate.
 */
export default function Landing2NewsletterJoinModal({
  delayMs = 5000,
  dismissible = true,
  subscribeSource = "landing2_blog_popup",
  sectionId = "newsletter-join-popup",
  persistKey,
}: Landing2NewsletterJoinModalProps) {
  const titleId = useId();
  const [suppressed, setSuppressed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (persistKey && readPersisted(persistKey)) {
      setSuppressed(true);
      return;
    }

    const timer = window.setTimeout(() => setOpen(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs, persistKey]);

  function dismissForever() {
    if (persistKey) writePersisted(persistKey);
    setSuppressed(true);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (dismissible && event.key === "Escape") dismissForever();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, dismissible, persistKey]);

  function closeAfterSubscribe() {
    if (persistKey) writePersisted(persistKey);
    setSuppressed(true);
    window.setTimeout(() => setOpen(false), 1400);
  }

  if (suppressed || !open) return null;

  const rootClass = dismissible
    ? "l2-blog-join"
    : "l2-blog-join l2-blog-join--no-dismiss";

  return (
    <div className={rootClass} role="presentation">
      {dismissible ? (
        <button
          type="button"
          className="l2-blog-join__backdrop"
          aria-label="Close join popup"
          onClick={dismissForever}
        />
      ) : (
        <div
          className="l2-blog-join__backdrop l2-blog-join__backdrop--block"
          aria-hidden
        />
      )}

      <div
        className="l2-blog-join__shell"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {dismissible ? (
          <button
            type="button"
            className="l2-blog-join__close"
            aria-label="Close"
            onClick={dismissForever}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : null}

        <span id={titleId} className="l2-blog-join__sr">
          Join our Newsletter
        </span>

        <div className="l2-intro-band l2-intro-band--newsletter l2-blog-join__band">
          <LandingIntro
            sideDecor
            sideDecorPair="mirrored-right"
            badge="Join our Newsletter"
            title="The Blueprint"
            lead="Join 5,000+ people learning how to start on social media, Twice a week, I share honest tips, guides, and Blueprint updates."
            showNudge={false}
            sectionId={sectionId}
            cta={
              <NewsletterOptIn
                source={subscribeSource}
                onSuccess={closeAfterSubscribe}
              />
            }
          />
        </div>
      </div>
    </div>
  );
}