import LandingStoryBlueprintTour from "@/components/gouti/LandingStoryBlueprintTour";
import LandingStoryYouCloud from "@/components/gouti/LandingStoryYouCloud";
import { Reveal } from "@/components/gouti/Reveal";

function DownArrows() {
  return (
    <svg
      className="landing-story__down-arrows"
      viewBox="0 0 120 42"
      fill="none"
      aria-hidden
    >
      <path
        d="M22 6l10 26M26 26l6 6 8-4"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 4v28M54 26l6 8 6-8"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 6l-10 26M94 26l-6 6-8-4"
        stroke="#2f5fd0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BangPair({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 40" fill="none" aria-hidden>
      <path
        d="M11 4c1.2 0 2.2 1 2 2.4L11.2 26c-.15 1.1-1.1 1.9-2.2 1.9-1.15 0-2.1-.85-2.2-2L5.2 6.5C5 5.2 6 4 7.4 4H11Z"
        stroke="#111"
        strokeWidth="1.6"
        fill="#111"
      />
      <circle cx="9.2" cy="34" r="2.6" fill="#111" />
      <path
        d="M27 7c1.1 0 2 .9 1.85 2.1l-1.5 18.2c-.12.95-.95 1.65-1.9 1.65-.98 0-1.8-.72-1.92-1.7L22.2 9.2C22 7.95 22.95 7 24.2 7H27Z"
        stroke="#111"
        strokeWidth="1.5"
        fill="#111"
        opacity="0.92"
      />
      <circle cx="25.2" cy="35.2" r="2.2" fill="#111" />
    </svg>
  );
}

/**
 * YOU cloud + I GOTCHU — same block used on /landing storytelling and
 * inside /landing2 beat-2 frame (without the intro title).
 */
export function LandingStoryYouGotchu({
  showIntro = true,
}: {
  /** “This is for you, if you..” — omit when embedding in a frame. */
  showIntro?: boolean;
} = {}) {
  return (
    <>
      {showIntro ? (
        <Reveal className="landing-story__beat" delayMs={20}>
          <header className="landing-story__intro">
            <h2 className="landing-story__intro-title">
              This is for you, if you..
            </h2>
          </header>
        </Reveal>
      ) : null}

      <LandingStoryYouCloud />

      <Reveal className="landing-story__beat" delayMs={40}>
        <div className="landing-story__gotchu-wrap">
          <DownArrows />
          <p className="landing-story__gotchu">I GOTCHU!</p>
        </div>
      </Reveal>
    </>
  );
}

/**
 * Soft landing storytelling.
 *
 * Defaults keep the full /landing beat. `/landing2` hides post–I GOTCHU pieces
 * (no-buy copy, YOUR BLUEPRINT badge, blueprint tour) — restore via props later.
 */
export default function LandingStorytelling({
  showNoBuy = true,
  showYourBlueprintBadge = true,
  showBlueprintTour = true,
  showBlueprintCallouts = true,
}: {
  /** “No $499 course / $999 mentorship” block under I GOTCHU. */
  showNoBuy?: boolean;
  /** Arrows + YOUR BLUEPRINT oval. */
  showYourBlueprintBadge?: boolean;
  /** Sample blueprint.webp stack. */
  showBlueprintTour?: boolean;
  /** Yellow floating tags around the sample blueprint. */
  showBlueprintCallouts?: boolean;
} = {}) {
  return (
    <section
      id="storytelling"
      className="landing-story"
      aria-label="Storytelling"
    >
      <div className="landing-story__inner">
        <LandingStoryYouGotchu />

        {/* ARCHIVED on /landing2: no-buy $ copy — set showNoBuy */}
        {showNoBuy ? (
          <Reveal className="landing-story__beat" delayMs={80}>
            <div className="landing-story__no-buy">
              <BangPair className="landing-story__bang landing-story__bang--left" />
              <p className="landing-story__no-buy-copy">
                <span className="landing-story__no-buy-line">
                  and, NO! You don&apos;t have to Buy $499 Course, or
                </span>
                <span className="landing-story__no-buy-line">
                  even You don&apos;t have to Get a 1-1 Mentorship for $999
                </span>
              </p>
              <BangPair className="landing-story__bang landing-story__bang--right" />
            </div>
          </Reveal>
        ) : null}

        {/* ARCHIVED on /landing2: YOUR BLUEPRINT oval — set showYourBlueprintBadge */}
        {showYourBlueprintBadge ? (
          <Reveal className="landing-story__beat" delayMs={40}>
            <div className="landing-story__gotchu-wrap landing-story__gotchu-wrap--next">
              <DownArrows />
              <p className="landing-story__gotchu">YOUR BLUEPRINT</p>
            </div>
          </Reveal>
        ) : null}

        {/* ARCHIVED on /landing2: blueprint.webp tour — set showBlueprintTour */}
        {showBlueprintTour ? (
          <LandingStoryBlueprintTour showCallouts={showBlueprintCallouts} />
        ) : null}
      </div>
    </section>
  );
}
