import FAQ from "@/components/FAQ";
import FinalOffer from "@/components/FinalOffer";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import MeetFounder from "@/components/gouti/MeetFounder";
import MessageTestimonials from "@/components/gouti/MessageTestimonials";
import GoutiYouformHero from "@/components/gouti/GoutiYouformHero";
import LandingStorytelling from "@/components/gouti/LandingStorytelling";
import LandingIntro from "@/components/gouti/LandingIntro";
import DrawablyCta from "@/components/gouti/v2/DrawablyCta";
import GoutiV2Footer from "@/components/gouti/v2/GoutiV2Footer";
import GoutiV2Header from "@/components/gouti/v2/GoutiV2Header";
import GoutiV2HeroTitle from "@/components/gouti/v2/GoutiV2HeroTitle";
import { getLaunchSpotStats } from "@/lib/spots";
import { getVisitorGeo } from "@/lib/visitor-geo";

const BASE = "/landing";
const FORM_CTA = "/form";
const SALE_PRICE = "$9";
const ORIGINAL_PRICE = "$18";

/**
 * Soft landing — same story as live `/`, with Drawably CTAs,
 * non-brutal section chrome, and gouti header/footer.
 */
export default async function SoftLandingPage() {
  const [spotStats, geo] = await Promise.all([
    getLaunchSpotStats(),
    getVisitorGeo(),
  ]);

  const pricingCta = `${BASE}#pricing`;

  return (
    <div className="gouti-v2 landing-soft">
      <GoutiV2Header basePath={BASE} />

      <div className="gouti-landing bg-[#fefefe]">
        <GoutiYouformHero
          ctaHref={pricingCta}
          blueprintsBuilt={spotStats.blueprintsBuilt}
          showInlineReview={false}
          showBlueprintPeek={false}
          socialProof="42 People got their Blueprint this week"
          headline={
            <GoutiV2HeroTitle
              as="span"
              id="landing-hero-title"
              className="landing-hero-title-reveal"
              lineClassName="yf-hero__title-line block whitespace-nowrap"
              lines={[
                "You want to start on Social Media,",
                "But you don't know how to...",
              ]}
            />
          }
          primaryCta={
            <DrawablyCta href={pricingCta}>Build my Blueprint →</DrawablyCta>
          }
        />

        <LandingStorytelling />

        <LandingIntro ctaHref={pricingCta} />

        <HowItWorks
          variant="soft"
          step1Preview="platform"
          step2Eyebrow="02 — BACKEND SYSTEM"
          heading={
            <>
              From Your Answers to{" "}
              <span className="yf-hero__how-to relative inline-block italic">
                Your Blueprint.
                <span className="yf-hero__how-to-mark" aria-hidden />
              </span>
            </>
          }
          caption="Takes less than 2 minutes, Start to finish."
        />

        <div id="about">
          <MeetFounder
            countryName={geo.countryName}
            flag={geo.flag}
            salePrice={SALE_PRICE}
            variant="soft"
          />
        </div>

        <Pricing
          variant="soft"
          originalPrice={ORIGINAL_PRICE}
          salePrice={SALE_PRICE}
          heading="Your next step starts here."
          subheading="Get the clarity you need to start your social media journey, with a blueprint built around you."
          offerBadge="EARLY SUPPORTERS"
          purchasePill="One Time Payment, Lifetime Access"
          features={[
            "Your Personalized Blueprint",
            "One-Click Download",
            "One Bonus Gift (Early birds only)",
            "7-Day Money-Back Guarantee",
          ]}
          ctaHref={FORM_CTA}
          checkoutButton={
            <DrawablyCta href={FORM_CTA} className="drawably-cta--block">
              BUILD MY BLUEPRINT →
            </DrawablyCta>
          }
        />

        <MessageTestimonials
          ctaHref={pricingCta}
          cta={
            <DrawablyCta href={pricingCta} className="drawably-cta--reviews">
              Let&apos;s Start →
            </DrawablyCta>
          }
        />

        <FAQ variant="soft" />

        <FinalOffer
          layout="centered"
          variant="soft"
          ctaHref={pricingCta}
          cta={
            <DrawablyCta href={pricingCta} className="drawably-cta--lg">
              Build my Blueprint →
            </DrawablyCta>
          }
        />
      </div>

      <GoutiV2Footer basePath={BASE} />
    </div>
  );
}
