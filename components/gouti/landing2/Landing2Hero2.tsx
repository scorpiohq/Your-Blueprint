import type { ReactNode } from "react";
import Link from "next/link";
import GoutiV2HeroTitle from "@/components/gouti/v2/GoutiV2HeroTitle";

/**
 * /landing2 craft canvas — core hero copy + hero-decor.svg backdrop.
 * Headline uses the Framer-style letter blur reveal (same as last version).
 */
export default function Landing2Hero2({
  primaryCta,
  socialProof,
}: {
  primaryCta: ReactNode;
  socialProof: ReactNode;
}) {
  return (
    <section id="hero2" className="l2-hero2" aria-label="Hero craft">
      <div className="l2-hero2__stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="l2-hero2__decor"
          src="/hero-decor.svg"
          alt=""
          width={1294}
          height={469}
          aria-hidden
        />

        <div className="l2-hero2__inner">
          <p className="l2-hero2__eyebrow">
            <span className="l2-hero2__eyebrow-dot" aria-hidden />
            {socialProof}
          </p>

          <h1 className="l2-hero2__title">
            <GoutiV2HeroTitle
              as="span"
              id="landing2-hero2-title"
              className="l2-hero2__title-reveal"
              lineClassName="l2-hero2__title-line"
              groupByWord
              lines={[
                "You want to Start on Social Media,",
                "But you don't know how to...",
              ]}
            />
          </h1>

          <p className="l2-hero2__sub">
            <span className="l2-hero2__sub-line">
              Answer 18 simple questions about you, and get a
            </span>
            <span className="l2-hero2__sub-line">
              personalized Blueprint that tells you exactly where to start.
            </span>
          </p>

          <div className="l2-hero2__cta">{primaryCta}</div>

          <p className="l2-hero2__signin">
            Already built yours?{" "}
            <Link href="/signin" className="l2-hero2__signin-link">
              Sign in.
            </Link>
          </p>
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="l2-hero2__pen"
        src="/pen-tip.svg"
        alt=""
        width={52}
        height={143}
        aria-hidden
      />
    </section>
  );
}
