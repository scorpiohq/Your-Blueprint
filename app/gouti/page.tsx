import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import GoutiFormCta from "@/components/gouti/GoutiFormCta";
import MeetFounder from "@/components/gouti/MeetFounder";
import GoutiV2CanvasStory from "@/components/gouti/v2/GoutiV2CanvasStory";
import GoutiV2Footer from "@/components/gouti/v2/GoutiV2Footer";
import GoutiV2Frame from "@/components/gouti/v2/GoutiV2Frame";
import GoutiV2Header from "@/components/gouti/v2/GoutiV2Header";
import GoutiV2Hero from "@/components/gouti/v2/GoutiV2Hero";
import { getVisitorGeo } from "@/lib/visitor-geo";
import "drawably/style.css";
import "./landing/landing.css";
import "./gouti-v2.css";

export const metadata = {
  title: "Landing (WIP)",
};

const FORM_CTA = "/form";
const SALE_PRICE = "$9";
const ORIGINAL_PRICE = "$18";

/**
 * New landing workspace — build here, ship to / when ready.
 */
export default async function GoutiWorkspaceLandingPage() {
  const geo = await getVisitorGeo();

  return (
    <div className="gouti-v2">
      <GoutiV2Header />
      <GoutiV2Hero />
      <GoutiV2Frame>
        <GoutiV2CanvasStory />
      </GoutiV2Frame>

      <div className="gouti-landing bg-[#fefefe]">
        <HowItWorks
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
          />
        </div>

        <Pricing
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
            <GoutiFormCta
              href={FORM_CTA}
              className="btn-brutal btn-brutal-primary inline-flex w-full items-center justify-center px-7 py-4 text-center text-base font-bold tracking-wide text-black sm:py-4.5 sm:text-lg"
            >
              BUILD MY BLUEPRINT →
            </GoutiFormCta>
          }
        />
      </div>

      <GoutiV2Footer />
    </div>
  );
}
