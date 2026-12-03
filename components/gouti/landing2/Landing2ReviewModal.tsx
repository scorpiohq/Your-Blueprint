"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`h-full w-full ${filled ? "fill-[#1a1a1a]" : "fill-transparent"}`}
    >
      <path
        d="M12 2.5l2.87 5.82 6.42.93-4.64 4.53 1.1 6.39L12 17.77l-5.75 3.02 1.1-6.39-4.64-4.53 6.42-.93L12 2.5z"
        stroke="#1a1a1a"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewDoneState({
  variant,
}: {
  variant: "thanks" | "already";
}) {
  return (
    <div className="l2-review-card__done" role="status">
      <span className="l2-review-card__done-icon" aria-hidden>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M7.5 12.2 10.4 15l6.1-6.5"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <p className="l2-review-card__done-title">
        {variant === "already" ? "Already shared" : "Thanks for sharing"}
      </p>
      <p className="l2-review-card__done-copy">
        {variant === "already"
          ? "You’ve already sent your thoughts on this Blueprint."
          : "We read every review — it helps a lot."}
      </p>
    </div>
  );
}

function ReviewForm({
  submissionId,
  alreadyShared,
  onShared,
}: {
  submissionId?: string;
  alreadyShared?: boolean;
  onShared?: () => void;
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [doneVariant, setDoneVariant] = useState<"thanks" | "already" | null>(
    alreadyShared ? "already" : null,
  );
  const [error, setError] = useState<string | null>(null);
  const [ratingError, setRatingError] = useState(false);

  const displayRating = hoverRating || rating;

  useEffect(() => {
    if (alreadyShared) setDoneVariant("already");
  }, [alreadyShared]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || doneVariant) return;

    if (rating < 1) {
      setRatingError(true);
      return;
    }
    setRatingError(false);

    if (!submissionId) {
      setError(
        "This preview can’t save reviews yet. Open your report from your email link.",
      );
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/submit-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId,
          rating,
          comment: comment.trim(),
        }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as
          | { error?: string; alreadySubmitted?: boolean }
          | null;

        if (response.status === 409 || body?.alreadySubmitted) {
          setDoneVariant("already");
          onShared?.();
          return;
        }

        throw new Error(body?.error ?? "Could not submit review");
      }

      setDoneVariant("thanks");
      onShared?.();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not submit review",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (doneVariant) {
    return <ReviewDoneState variant={doneVariant} />;
  }

  return (
    <div className="l2-review-card__body">
      <div
        className={`l2-review-soft__stars l2-review-card__stars${ratingError ? " l2-review-card__stars--error" : ""}`}
        role="radiogroup"
        aria-label="Star rating (required)"
        aria-required="true"
      >
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={rating === value}
            aria-label={`${value} star${value === 1 ? "" : "s"}`}
            className="l2-review-soft__star"
            onClick={() => {
              setRating(value);
              setRatingError(false);
            }}
            onMouseEnter={() => setHoverRating(value)}
            onMouseLeave={() => setHoverRating(0)}
            onFocus={() => setHoverRating(value)}
            onBlur={() => setHoverRating(0)}
          >
            <StarIcon filled={value <= displayRating} />
          </button>
        ))}
      </div>

      {ratingError ? (
        <p className="l2-review-card__rating-hint" role="alert">
          Choose a star rating to continue.
        </p>
      ) : null}

      <form className="l2-review-soft__form" onSubmit={handleSubmit} noValidate>
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="How was your experience? Tell me what helped and where we can make it better."
          rows={4}
          maxLength={1000}
          className="l2-review-soft__textarea l2-review-card__textarea"
          disabled={isSubmitting}
        />
        <button
          type="submit"
          className="l2-soft-cta l2-soft-cta--dark l2-soft-cta--block l2-review-card__submit"
          disabled={isSubmitting || rating < 1}
        >
          {isSubmitting ? "Sending…" : "Submit"}
        </button>
      </form>

      {error ? (
        <p className="l2-newsletter__msg l2-newsletter__msg--error">{error}</p>
      ) : null}
    </div>
  );
}

/**
 * Blueprint review popup — compact card (stars + comment).
 */
export default function Landing2ReviewModal({
  open,
  onClose,
  submissionId,
  alreadyShared = false,
  onShared,
}: {
  open: boolean;
  onClose: () => void;
  submissionId?: string;
  alreadyShared?: boolean;
  onShared?: () => void;
}) {
  const titleId = useId();
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || !portalReady) return null;

  const title = alreadyShared ? "Already shared" : "Share your thoughts";

  return createPortal(
    <div
      className="l2-blog-join l2-blog-join--review landing-soft"
      role="presentation"
    >
      <button
        type="button"
        className="l2-blog-join__backdrop"
        aria-label="Close review popup"
        onClick={onClose}
      />

      <div
        className="l2-review-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="l2-review-card__header">
          <h2 id={titleId} className="l2-review-card__title">
            {title}
          </h2>
          <button
            type="button"
            className="l2-review-card__close"
            aria-label="Close"
            onClick={onClose}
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
        </header>

        <ReviewForm
          key={`${submissionId ?? "preview"}-${alreadyShared ? "shared" : "open"}`}
          submissionId={submissionId}
          alreadyShared={alreadyShared}
          onShared={() => {
            onShared?.();
            window.setTimeout(() => onClose(), 900);
          }}
        />
      </div>
    </div>,
    document.body,
  );
}
