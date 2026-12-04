import FAQ from "@/components/FAQ";
import FinalOffer from "@/components/FinalOffer";
import Pricing from "@/components/Pricing";
import LandingIntro from "@/components/gouti/LandingIntro";
import Landing2Hero2 from "@/components/gouti/landing2/Landing2Hero2";
import Landing2ProductFlow from "@/components/gouti/landing2/Landing2ProductFlow";
import Landing2Reviews from "@/components/gouti/landing2/Landing2Reviews";
import Landing2SlimFooter from "@/components/gouti/landing2/Landing2SlimFooter";
import Landing2NewsletterTopics from "@/components/gouti/landing2/Landing2NewsletterTopics";
import NewsletterOptIn from "@/components/gouti/landing2/NewsletterOptIn";
import SoftCta from "@/components/gouti/landing2/SoftCta";
import GoutiV2Header from "@/components/gouti/v2/GoutiV2Header";
import {
  FORM_PATH,
  HOME_PATH,
} from "@/lib/site-paths";
import { getLaunchSpotStats } from "@/lib/spots";

const SALE_PRICE = "$9";
const ORIGINAL_PRICE = "$18";

export default async function Landing2HomePage({
  basePath = HOME_PATH,
  formHref = FORM_PATH,
}: {
  basePath?: string;
  formHref?: string;
}) {
  const spotStats = await getLaunchSpotStats();
  const pricingCta = `${basePath}#pricing`;
  const heroSocialProof = `${spotStats.spotsClaimed.toLocaleString("en-US")} people started this week`;

  return (
    <div className="gouti-v2 landing-soft">
      <GoutiV2Header
        basePath={basePath}
        ctaLabel="Build my Blueprint →"
        ctaHref={`${basePath}#pricing`}
        ctaBrand
        ctaSoft
      />

      <main id="main" className="gouti-landing bg-[#fefefe]">
        <Landing2Hero2
          socialProof={heroSocialProof}
          primaryCta={
            <SoftCta href={pricingCta}>Build my Blueprint →</SoftCta>
          }
        />

        <div className="l2-intro-band">
          <LandingIntro
            ctaHref={pricingCta}
            sideDecor
            sideDecorPair="mirrored-right"
            title="Meet Your Blueprint"
            nudgeCopy="About 5 minutes, then it’s yours ♥"
            showNudgeHeart={false}
            cta={<SoftCta href={pricingCta}>Build my Blueprint →</SoftCta>}
          />
          <Landing2ProductFlow ctaHref={pricingCta} />
        </div>

        <Landing2Reviews />

        <Pricing
          variant="soft"
          originalPrice={ORIGINAL_PRICE}
          salePrice={SALE_PRICE}
          spotsRemaining={spotStats.spotsClaimed}
          sectionBadge="Pricing"
          heading="Simple, One-time pricing."
          subheading="Priced low on purpose, so money never stops you from starting."
          showPriceLadder
          offerBadge="Launch pricing"
          purchasePill="One Time Payment, Lifetime Access"
          features={[
            "Your Personalized Blueprint",
            "Pay once. Yours forever",
            "Lifetime access",
            "7-day Money-back guarantee",
          ]}
          showMoneyBack={false}
          ctaNote="Real help shouldn’t cost $499. That’s why it’s $9."
          ctaHref={formHref}
          checkoutButton={
            <SoftCta href={formHref} className="l2-soft-cta--block">
              Build my Blueprint · $9 →
            </SoftCta>
          }
        />

        <div className="l2-intro-band l2-intro-band--faq">
          <FAQ
            variant="soft"
            sectionBadge="FAQ"
            heading="Frequently asked Questions"
          />
        </div>

        <FinalOffer
          layout="centered"
          variant="soft"
          ctaHref={pricingCta}
          title={
            <>
              <span className="block">You&apos;ve read enough.</span>
              <span className="block">Now take your first step.</span>
            </>
          }
          subheading="A few minutes from now, you’ll know your first step."
          cta={
            <SoftCta href={pricingCta} className="l2-soft-cta--lg">
              Build my Blueprint · $9 →
            </SoftCta>
          }
        />

        <div
          id="newsletter"
          className="l2-intro-band l2-intro-band--newsletter"
        >
          <LandingIntro
            sideDecor
            sideDecorPair="mirrored-right"
            sectionId="newsletter-join"
            badge="Join our Newsletter"
            title="The Blueprint"
            lead="Join 5,000+ people learning how to start on social media, Twice a week, I share honest tips, guides, and Blueprint updates."
            nudgeCopy="Just honest stuff, no spam ♥"
            showNudgeHeart={false}
            cta={<NewsletterOptIn source="landing2" />}
          />
          <Landing2NewsletterTopics />
        </div>
      </main>

      <Landing2SlimFooter basePath={basePath} />
    </div>
  );
}