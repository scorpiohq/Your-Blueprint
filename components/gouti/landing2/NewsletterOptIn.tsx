"use client";

import { useState, type FormEvent } from "react";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

type Status = "idle" | "loading" | "error" | "success";

/**
 * Blog newsletter opt-in — email + Subscribe, with invalid / double-opt success states.
 */
export default function NewsletterOptIn({
  source = "landing2_blog",
  onSuccess,
}: {
  source?: string;
  onSuccess?: () => void;
} = {}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState(
    "Not a valid email. Try again.",
  );

  const showHint =
    email.trim().length === 0 && status !== "error" && status !== "success";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim().toLowerCase();

    if (!isValidEmail(value)) {
      setErrorMsg("Not a valid email. Try again.");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source }),
      });

      if (!res.ok) {
        setErrorMsg(
          res.status === 503
            ? "Newsletter is not configured yet."
            : "Not a valid email. Try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      onSuccess?.();
    } catch {
      setErrorMsg("Not a valid email. Try again.");
      setStatus("error");
    }
  }

  return (
    <div className="l2-newsletter">
      <form className="l2-newsletter__form" onSubmit={onSubmit} noValidate>
        <input
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Your email"
          value={email}
          disabled={status === "loading" || status === "success"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          className="l2-newsletter__input"
          aria-invalid={status === "error"}
          aria-describedby="l2-newsletter-msg"
        />
        <button
          type="submit"
          className="l2-newsletter__btn"
          disabled={status === "loading" || status === "success"}
        >
          {status === "loading" ? "…" : "Subscribe"}
        </button>
      </form>

      {showHint ? (
        <p id="l2-newsletter-msg" className="l2-newsletter__msg l2-newsletter__msg--hint">
          Free · Unsubscribe anytime.
        </p>
      ) : null}

      {status === "error" ? (
        <p
          id="l2-newsletter-msg"
          className="l2-newsletter__msg l2-newsletter__msg--error"
          role="alert"
        >
          {errorMsg}
        </p>
      ) : null}

      {status === "success" ? (
        <p
          id="l2-newsletter-msg"
          className="l2-newsletter__msg l2-newsletter__msg--success"
          role="status"
        >
          Double opt in required – Check your inbox (may take 2 mins) :)
        </p>
      ) : null}
    </div>
  );
}
