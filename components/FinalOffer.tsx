import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/gouti/Reveal";

function FeaturePill({
  children,
  soft,
}: {
  children: string;
  soft?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2 text-base font-medium text-[#222] sm:text-[17px] lg:text-lg">
      <span
        className={
          soft
            ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC940] text-xs font-bold text-black sm:h-6 sm:w-6 sm:text-sm"
            : "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black bg-[#FFC940] text-xs font-bold text-black shadow-[1px_1px_0_0_#000] sm:h-6 sm:w-6 sm:text-sm"
        }
      >
        ✓
      </span>
      {children}
    </span>
  );
}

export default function FinalOffer({
  ctaHref = "/form",
  /** `centered` = no report preview, all copy centered (gouti landing). */
  layout = "default",
  variant = "brutal",
  cta,
  title = "Start with clarity, not confusion.",
  subheading = "Answer 18 simple questions about you, and get a personalized Blueprint that tells you exactly where to start.",
}: {
  ctaHref?: string;
  layout?: "default" | "centered";
  /** Soft = no grid / brutal badge chrome. */
  variant?: "brutal" | "soft";
  /** Optional custom CTA (e.g. Drawably). */
  cta?: ReactNode;
  title?: ReactNode;
  subheading?: string;
}) {
  const centered = layout === "centered";
  const soft = variant === "soft";

  const defaultCta = (
    <Link
      href={ctaHref}
      className="btn-brutal btn-brutal-primary inline-flex min-w-[240px] items-center justify-center gap-2 px-10 py-4.5 text-lg font-bold tracking-wide text-black sm:min-w-[280px] sm:px-12 sm:py-5 sm:text-xl"
    >
      Build my Blueprint →
    </Link>
  );

  return (
    <section
      id="final-offer"
      className={
        soft
          ? "bg-transparent px-4 py-14 sm:px-8 sm:py-20"
          : "grid-bg px-4 py-14 sm:px-8 sm:py-20"
      }
    >
      <div
        className={
          centered
            ? "mx-auto flex w-full max-w-[1100px] flex-col items-center text-center"
            : "mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-10 lg:gap-12"
        }
      >
        <Reveal delayMs={centered ? 0 : 100}>
          <div
            className={
              centered
                ? "mx-auto flex w-full max-w-[980px] flex-col items-center text-center"
                : "mx-auto w-full text-center md:mx-0 md:w-max md:max-w-full md:translate-y-2 md:-translate-x-2 md:text-left lg:-translate-x-3"
            }
          >
            {soft ? (
              <span className="final-offer-badge pricing-soft__badge mb-5 sm:mb-6">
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
                <span className="pricing-soft__badge-text">Get started</span>
              </span>
            ) : (
              <span className="final-offer-badge mb-5 inline-block border border-black bg-[#E5C4A1] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-black shadow-[3px_3px_0_0_#000] sm:mb-6 sm:text-xs">
                GET STARTED
              </span>
            )}

            <h2
              className={
                centered
                  ? "final-offer-title m-0 text-[clamp(1.65rem,4.2vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.02em] text-black"
                  : "final-offer-title text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold leading-[1.15] tracking-tight text-black md:whitespace-nowrap"
              }
            >
              {title}
            </h2>

            {centered ? (
              <>
                <p className="final-offer-sub mt-5 max-w-[34rem] text-[15px] leading-[1.65] text-[#6B6B6B] text-balance sm:mt-6 sm:text-[17px] sm:leading-[1.7]">
                  {subheading}
                </p>

                <div className="final-offer-pills mt-7 flex w-full flex-col items-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
                  <FeaturePill soft={soft}>One-time payment</FeaturePill>
                  <FeaturePill soft={soft}>Lifetime Access</FeaturePill>
                  <FeaturePill soft={soft}>Money-back guarantee</FeaturePill>
                </div>

                <div className="mt-7 sm:mt-9">{cta ?? defaultCta}</div>
              </>
            ) : (
              <div className="mt-4 sm:mt-5 md:w-0 md:min-w-full">
                <p className="final-offer-sub mt-4 text-[17px] leading-relaxed text-[#555] sm:mt-5 sm:text-lg md:text-[19px] lg:text-xl">
                  Answer 18 simple questions about you, and get a personalized
                  Blueprint that tells you exactly where to start.
                </p>

                <div className="final-offer-pills mt-6 flex flex-col items-center gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 md:justify-start">
                  <FeaturePill soft={soft}>One-time payment</FeaturePill>
                  <FeaturePill soft={soft}>Lifetime Access</FeaturePill>
                  <FeaturePill soft={soft}>Money-back guarantee</FeaturePill>
                </div>

                <div className="mt-7 sm:mt-9">{cta ?? defaultCta}</div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
