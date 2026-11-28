"use client";

import { useRouter } from "next/navigation";
import { journeyFadeTo } from "@/components/gouti/journeyFade";

/**
 * Fast CSS CTA for landing2 — same language as newsletter Subscribe.
 * No Drawably sketch cost.
 */
export default function SoftCta({
  href,
  onClick,
  children,
  className = "",
  variant = "brand",
  disabled = false,
  "aria-label": ariaLabel,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  /** `brand` = yellow fill; `dark` = black fill (Subscribe style). */
  variant?: "brand" | "dark";
  disabled?: boolean;
  "aria-label"?: string;
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      className={`l2-soft-cta l2-soft-cta--${variant} ${className}`.trim()}
      onClick={() => {
        if (onClick) {
          onClick();
          return;
        }
        if (href) journeyFadeTo(href, router, { durationMs: 420 });
      }}
    >
      {children}
    </button>
  );
}
