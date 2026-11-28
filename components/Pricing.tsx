"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { TOTAL_BLUEPRINT_SPOTS } from "@/lib/spots";
import { Reveal } from "@/components/gouti/Reveal";

const defaultFeatures = [
  "Your Personalized Blueprint",
  "Download It Instantly",
  "Lifetime Access",
  "7-Day Money-Back Guarantee",
];

function CheckIcon() {
  return (
    <span
      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black bg-[#FFC940] text-xs font-bold text-black"
      aria-hidden="true"
    >
      ✓
    </span>
  );
}

type PricingProps = {
  originalPrice?: string;
  salePrice?: string;
  offerBadge?: string;
  planLabel?: string;
  purchasePill?: string;
  scarcityNote?: string;
  buttonLabel?: string;
  spotsRemaining?: number;
  totalSpots?: number;
  showIntro?: boolean;
  /** Brutal tan “PRICING” badge above the title. */
  showPricingBadge?: boolean;
  /**
   * Soft-only organic highlighter badge above the headline
   * (same style as landing2 flow badges). e.g. "Pricing"
   */
  sectionBadge?: string;
  /** Section headline above the pricing card. */
  heading?: string;
  /** Optional line under the headline. */
  subheading?: string;
  features?: string[];
  checkoutButton?: ReactNode;
  showInstantPdfRow?: boolean;
  showMoneyBack?: boolean;
  ctaHref?: string;
  /** Soft = Stanley-style rounded UI (gouti). Brutal = live homepage. */
  variant?: "brutal" | "soft";
  /** Soft-only: tier ladder between subheadline and the pricing card. */
  showPriceLadder?: boolean;
  /** Line under the CTA button. */
  ctaNote?: string;
};

type LadderTier = {
  label: string;
  price: string;
  status: "done" | "active" | "next";
  statusText: string;
  progress: number;
};

function PriceLadder({
  salePrice,
  originalPrice,
  spotsClaimed,
}: {
  salePrice: string;
  originalPrice: string;
  /** Live claimed spots (Special offer tier) — +1 per paid sale after baseline. */
  spotsClaimed: number;
}) {
  const claimed = Math.max(
    0,
    Math.min(TOTAL_BLUEPRINT_SPOTS, Math.round(spotsClaimed)),
  );

  const tiers: LadderTier[] = [
    {
      label: "Early bird",
      price: "$5",
      status: "done",
      statusText: "100/100",
      progress: 100,
    },
    {
      label: "Special offer",
      price: salePrice,
      status: "active",
      statusText: `${claimed}/${TOTAL_BLUEPRINT_SPOTS}`,
      progress: claimed,
    },
    {
      label: "Then",
      price: originalPrice,
      status: "next",
      statusText: "after that",
      progress: 0,
    },
  ];

  return (
    <div className="l2-price-ladder" aria-label="Price stages">
      {tiers.map((tier) => (
        <div
          key={tier.label}
          className={`l2-price-ladder__row l2-price-ladder__row--${tier.status}`}
        >
          <span className="l2-price-ladder__icon" aria-hidden>
            {tier.status === "done" ? (
              <span className="l2-price-ladder__check">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                  <path
                    d="M3.5 8.2 6.4 11l6.1-6.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            ) : tier.status === "active" ? (
              <span className="l2-price-ladder__dot" />
            ) : (
              <span className="l2-price-ladder__ring" />
            )}
          </span>

          <p className="l2-price-ladder__label">
            {tier.label}
            <span className="l2-price-ladder__sep" aria-hidden>
              ·
            </span>
            <span className="l2-price-ladder__price">{tier.price}</span>
          </p>

          <div
            className="l2-price-ladder__bar"
            role="progressbar"
            aria-valuenow={tier.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${tier.label} progress`}
          >
            <span
              className="l2-price-ladder__fill"
              style={{ width: `${tier.progress}%` }}
            />
          </div>

          <p className="l2-price-ladder__status">{tier.statusText}</p>
        </div>
      ))}
    </div>
  );
}

export default function Pricing({
  originalPrice = "$18",
  salePrice = "$9",
  offerBadge = "LIMITED OFFER",
  planLabel = "YOUR BLUEPRINT",
  purchasePill = "One Time Payment",
  scarcityNote = "Special launch price, going up once these spots are gone.",
  buttonLabel = "BUILD MY BLUEPRINT →",
  spotsRemaining,
  totalSpots = TOTAL_BLUEPRINT_SPOTS,
  showIntro = true,
  showPricingBadge = true,
  sectionBadge,
  heading = "Your first step. Right here.",
  subheading,
  features = defaultFeatures,
  checkoutButton,
  showInstantPdfRow = false,
  showMoneyBack = true,
  ctaHref = "/form",
  variant = "brutal",
  showPriceLadder = false,
  ctaNote,
}: PricingProps) {
  const soft = variant === "soft";
  const hasSpots =
    typeof spotsRemaining === "number" && Number.isFinite(spotsRemaining);
  const remaining = hasSpots
    ? Math.max(0, Math.min(totalSpots, spotsRemaining))
    : null;
  const fillPercent =
    remaining != null && totalSpots > 0
      ? Math.max(4, Math.min(100, (remaining / totalSpots) * 100))
      : 0;

  return (
    <section
      id="pricing"
      className={
        soft
          ? "bg-transparent px-5 py-20 sm:px-8 sm:py-28"
          : "grid-bg px-6 py-12 sm:px-8 sm:py-16"
      }
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {showIntro ? (
          <Reveal className="flex w-full flex-col items-center">
            {soft ? (
              <>
                {sectionBadge ? (
                  <span className="pricing-soft__badge">
                    <svg
                      className="pricing-soft__badge-mark"
                      viewBox="0 0 520 92"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path
                        d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
                        fill="rgb(255, 201, 64)"
                      />
                    </svg>
                    <span className="pricing-soft__badge-text">
                      {sectionBadge}
                    </span>
                  </span>
                ) : null}
                <h2
                  className={`max-w-xl text-[clamp(1.85rem,4.5vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#121212] ${
                    subheading ? "mb-4" : "mb-10 sm:mb-12"
                  }`}
                >
                  {heading}
                </h2>
                {subheading ? (
                  <p
                    className={`max-w-xl text-[15px] leading-relaxed text-[#6B6B6B] sm:text-[17px] ${
                      showPriceLadder
                        ? "mb-7 sm:mb-8"
                        : "mb-10 sm:mb-12"
                    }`}
                  >
                    {subheading}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                {showPricingBadge ? (
                  <span className="mb-6 inline-block border border-black bg-[#E5C4A1] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-black shadow-[3px_3px_0_0_#000] sm:mb-7 sm:text-xs">
                    PRICING
                  </span>
                ) : null}

                <h2
                  className={`max-w-3xl text-[clamp(1.5rem,4.2vw,3.25rem)] font-bold leading-tight tracking-wide text-black ${
                    subheading ? "mb-4 sm:mb-5" : "mb-10 sm:mb-12"
                  }`}
                  style={{ fontFamily: "var(--font-hero)" }}
                >
                  {heading}
                </h2>
                {subheading ? (
                  <p
                    className="mb-10 max-w-xl text-[15px] leading-relaxed text-[#6B6B6B] sm:mb-12 sm:text-[17px]"
                    style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                    }}
                  >
                    {subheading}
                  </p>
                ) : null}
              </>
            )}
          </Reveal>
        ) : null}

        {soft && showPriceLadder && remaining != null ? (
          <Reveal className="l2-price-ladder-wrap" delayMs={40}>
            <PriceLadder
              salePrice={salePrice}
              originalPrice={originalPrice}
              spotsClaimed={remaining}
            />
          </Reveal>
        ) : null}

        <Reveal className="relative w-full max-w-lg sm:max-w-xl lg:max-w-2xl" delayMs={80}>
          {offerBadge ? (
            <span
              className={
                soft
                  ? "absolute -top-3 right-5 z-10 inline-block rounded-full bg-[#FFC940] px-3.5 py-1.5 text-[11px] font-semibold tracking-[-0.01em] text-black shadow-[0_2px_10px_rgba(0,0,0,0.08)] sm:right-6 sm:px-4 sm:text-[12px]"
                  : "absolute -top-3 right-4 z-10 inline-block border border-black bg-[#FFC940] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-black shadow-[3px_3px_0_0_#000] sm:right-5 sm:text-[11px]"
              }
              style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              }}
            >
              {offerBadge}
            </span>
          ) : null}

          <div
            className={
              soft
                ? "rounded-[28px] border border-black/[0.06] bg-white p-6 text-left shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-8 lg:p-10"
                : "border-2 border-black bg-white p-6 text-left shadow-[8px_8px_0_0_#000] sm:p-8 lg:p-10"
            }
          >
            <p className="pricing-plan-label text-[13px] font-semibold tracking-[0.14em] text-[#6B6B6B] sm:text-[14px]">
              {planLabel}
            </p>

            <div className="mt-4 flex flex-wrap items-end gap-x-2.5 gap-y-1 sm:mt-5">
              <span
                className="pricing-price text-[3rem] font-black leading-none text-black sm:text-[3.5rem] lg:text-[3.75rem]"
                style={
                  soft
                    ? undefined
                    : { fontFamily: "var(--font-hero)" }
                }
              >
                {salePrice}
              </span>
              {originalPrice ? (
                <span
                  className="pricing-price mb-0.5 text-[2rem] font-black leading-none text-[#999] line-through decoration-2 sm:mb-1 sm:text-[2.25rem] lg:text-[2.4rem]"
                  style={
                    soft
                      ? undefined
                      : { fontFamily: "var(--font-hero)" }
                  }
                >
                  {originalPrice}
                </span>
              ) : null}
            </div>

            <p className="pricing-purchase-pill mt-2 text-sm text-[#6B6B6B] sm:text-[15px]">
              {purchasePill}
            </p>

            {remaining != null && !(soft && showPriceLadder) ? (
              <div className="mt-6 sm:mt-7">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span
                    className={
                      soft
                        ? "inline-flex items-center gap-1.5 rounded-full bg-[#FFF1C2] px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-black"
                        : "inline-flex items-center gap-1.5 border border-black bg-[#FFC940] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-black shadow-[2px_2px_0_0_#000]"
                    }
                  >
                    <span
                      className={
                        soft
                          ? "h-1.5 w-1.5 rounded-full bg-[#E8A317]"
                          : "h-1.5 w-1.5 bg-black"
                      }
                      aria-hidden="true"
                    />
                    SPOTS
                  </span>
                  <p className="text-sm text-[#6B6B6B]">
                    <span className="font-bold text-black">{remaining}</span>
                    {" / "}
                    {totalSpots}
                  </p>
                </div>

                <div
                  className={
                    soft
                      ? "h-2 overflow-hidden rounded-full bg-[#F0F0F0]"
                      : "h-2.5 overflow-hidden border border-black bg-white"
                  }
                  role="progressbar"
                  aria-valuenow={remaining}
                  aria-valuemin={0}
                  aria-valuemax={totalSpots}
                  aria-label={`${remaining} of ${totalSpots} spots claimed`}
                >
                  <div
                    className={
                      soft
                        ? "h-full rounded-full bg-[#FFC940] transition-[width] duration-500"
                        : "h-full bg-[#FFC940] transition-[width] duration-500"
                    }
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>

                {scarcityNote ? (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#6B6B6B]">
                    {scarcityNote}
                  </p>
                ) : null}
              </div>
            ) : null}

            <ul className="mt-7 space-y-3.5 sm:mt-8 sm:space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  {soft ? (
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#121212] sm:mt-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3.2 8.2 6.4 11.2 12.8 4.5" />
                    </svg>
                  ) : (
                    <CheckIcon />
                  )}
                  <span className="pricing-feature text-sm leading-snug text-[#333] sm:text-base">
                    {feature}
                  </span>
                </li>
              ))}

              {showInstantPdfRow ? (
                <li className="flex items-start justify-between gap-3">
                  <span className="flex min-w-0 items-start gap-2.5">
                    <CheckIcon />
                    <span className="text-sm leading-snug text-[#333] sm:text-base">
                      Early Bird Gift 🎁
                    </span>
                  </span>
                  <span className="flex shrink-0 items-baseline gap-1.5 pt-0.5">
                    <span className="text-sm font-bold text-black">Free</span>
                    <span className="text-sm text-[#888] line-through">$9</span>
                  </span>
                </li>
              ) : null}
            </ul>

            {showMoneyBack ? (
              <div
                className={
                  soft
                    ? "mt-7 flex items-start gap-3 rounded-2xl bg-[#FAFAFA] p-3.5 text-left sm:mt-8 sm:p-4"
                    : "mt-7 flex items-start gap-3 border border-black/15 bg-[#F9F9F9] p-3.5 text-left shadow-[2px_2px_0_0_rgba(0,0,0,0.04)] sm:mt-8 sm:p-4"
                }
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-[#22C55E]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <p className="pricing-moneyback text-xs leading-relaxed text-[#555] sm:text-sm">
                  <strong className="pricing-moneyback-lead font-semibold text-black">
                    Money-back guarantee.
                  </strong>{" "}
                  If your Blueprint doesn&apos;t give you a clear next step,
                  email us within 7 days for a full refund.
                </p>
              </div>
            ) : null}

            <div className="mt-7 sm:mt-8">
              {checkoutButton ?? (
                <Link
                  href={ctaHref}
                  className={
                    soft
                      ? "st-cta inline-flex w-full items-center justify-center rounded-full px-7 py-4 text-[15px] font-medium text-white"
                      : "btn-brutal btn-brutal-primary inline-flex w-full items-center justify-center px-7 py-4 text-base font-bold tracking-wide text-black text-center sm:py-4.5 sm:text-lg"
                  }
                >
                  {soft ? "Build my Blueprint →" : buttonLabel}
                </Link>
              )}
              <p
                className="pricing-cta-note mt-3 text-center text-[14px] text-[#5A5A5A] sm:text-[15px]"
                style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
              >
                {ctaNote ??
                  `This won't stay ${salePrice} forever, build yours..`}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
