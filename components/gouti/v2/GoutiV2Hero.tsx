import GoutiV2HeroCta from "@/components/gouti/v2/GoutiV2HeroCta";
import GoutiV2HeroTitle from "@/components/gouti/v2/GoutiV2HeroTitle";

function InfoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 11v5M12 8h.01"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Framer-inspired hero — art backdrop like footer, content overlaid in the sky.
 */
export default function GoutiV2Hero() {
  return (
    <section className="gouti-v2-hero" id="hero" aria-labelledby="gouti-v2-title">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-section.jpg"
        alt=""
        width={1942}
        height={809}
        className="gouti-v2-hero__bg"
      />

      <div className="gouti-v2-hero__content">
        {/* Spacer keeps title/CTA position after badge removal */}
        <div className="gouti-v2-hero__badge-spacer" aria-hidden />

        <GoutiV2HeroTitle />

        <p className="gouti-v2-hero__sub">
          Answer 18 simple questions about you, and get a personalized Blueprint
          that tells you exactly where to start.
        </p>

        <div className="gouti-v2-hero__cta-wrap">
          <GoutiV2HeroCta />
          <p className="gouti-v2-hero__note">
            <span className="gouti-v2-hero__note-mark">
              <InfoIcon />
              No credit card required
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
