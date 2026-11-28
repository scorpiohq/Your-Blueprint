"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { blueprintPath } from "@/lib/craft-report";
import { useState, type KeyboardEvent } from "react";

/**
 * Soft landing2 sign-in — name + email, same field language as the newsletter.
 */
export default function Landing2SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("return")?.trim();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const canSubmit = Boolean(name.trim() && email.trim());

  async function handleSignIn() {
    if (!canSubmit || loading) return;

    setLoading(true);
    setError(false);

    try {
      const res = await fetch("/api/check-signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email }),
      });
      const result = await res.json();

      if (result.found) {
        const target =
          returnTo && returnTo.startsWith("/blueprint/")
            ? returnTo
            : blueprintPath(result.id);
        router.push(target);
        return;
      }

      setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && canSubmit && !loading) {
      handleSignIn();
    }
  }

  return (
    <div className="l2-signin">
      <div className="l2-signin__fields">
        <input
          id="l2-signin-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Your name"
          autoComplete="name"
          aria-label="Name"
          disabled={loading}
          className="l2-signin__input"
        />

        <input
          id="l2-signin-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder="you@email.com"
          autoComplete="email"
          inputMode="email"
          aria-label="Email"
          disabled={loading}
          className="l2-signin__input"
          aria-invalid={error}
        />
      </div>

      {error ? (
        <p className="l2-signin__msg l2-signin__msg--error" role="alert">
          We couldn&apos;t find you. Double-check your name and email, and try
          again.
        </p>
      ) : null}

      <div className="l2-signin__cta">
        <button
          type="button"
          className="l2-soft-cta l2-soft-cta--dark l2-soft-cta--block l2-signin__btn"
          disabled={loading || !canSubmit}
          onClick={handleSignIn}
        >
          {loading ? "Checking…" : "Sign in"}
        </button>
      </div>

      <p className="l2-signin__foot">
        Don&apos;t have a blueprint yet?{" "}
        <Link href="/#pricing" className="l2-signin__foot-link">
          Build my Blueprint
        </Link>
      </p>
    </div>
  );
}
