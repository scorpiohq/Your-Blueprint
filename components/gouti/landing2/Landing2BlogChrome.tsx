import type { ReactNode } from "react";
import LandingIntro from "@/components/gouti/LandingIntro";
import Landing2BlogJoinPopup from "@/components/gouti/landing2/Landing2BlogJoinPopup";
import Landing2SlimFooter from "@/components/gouti/landing2/Landing2SlimFooter";
import NewsletterOptIn from "@/components/gouti/landing2/NewsletterOptIn";
import GoutiV2Footer from "@/components/gouti/v2/GoutiV2Footer";
import GoutiV2Header, {
  type GoutiV2NavItem,
} from "@/components/gouti/v2/GoutiV2Header";
import { HOME_PATH } from "@/lib/site-paths";

const BASE = HOME_PATH;
const PRICING_CTA = `${BASE}#pricing`;

/**
 * landing2 blog chrome: header + rounded band + footer.
 * Intro showcase stays on the index; post pages pass showIntro={false}.
 * Policies (and similar) pass intro props to reuse the same shell.
 */
export default function Landing2BlogChrome({
  children,
  showIntro = true,
  badge = "Blogs",
  title = "The Blueprint",
  lead = "Join 5,000+ people learning how to start on social media, Twice a week, I share honest tips, guides, and Blueprint updates.",
  nudgeCopy = "Just honest stuff, no spam ♥",
  showNudgeHeart = false,
  showNudge = true,
  sideDecor = true,
  sideDecorPair = "mirrored-right",
  sideDecorMobileLeftMirror = false,
  showDecor = true,
  cta,
  sectionId,
  footerVariant = "slim",
  showJoinPopup = false,
  bodyClassName = "",
  bandClassName = "",
  nudgeArrow = "default",
  header,
  headerCtaLabel = "Build my Blueprint →",
  headerCtaHref = PRICING_CTA,
  headerCtaOnClick,
  headerCtaDisabled = false,
  headerCtaSoftVariant = "brand",
  headerNavItems,
  footerQuickLinks = true,
  headerBrandLinked = true,
}: {
  children: ReactNode;
  showIntro?: boolean;
  badge?: string;
  title?: string;
  lead?: ReactNode;
  nudgeCopy?: string;
  showNudgeHeart?: boolean;
  showNudge?: boolean;
  sideDecor?: boolean;
  sideDecorPair?: "left-right" | "mirrored-right";
  sideDecorMobileLeftMirror?: boolean;
  showDecor?: boolean;
  cta?: ReactNode;
  sectionId?: string;
  /** `slim` = Landing2SlimFooter only (same as /landing2). Default. */
  footerVariant?: "default" | "slim";
  /** Newsletter join popup (blog post pages only while crafting). */
  showJoinPopup?: boolean;
  /** Extra classes on the band body (e.g. wider for report preview). */
  bodyClassName?: string;
  /** Extra classes on the outer dotted band. */
  bandClassName?: string;
  /** Nudge arrow style (report page uses `down-filled`). */
  nudgeArrow?: "default" | "down-filled";
  /** Replace default marketing header (e.g. signed-in report header). */
  header?: ReactNode;
  /** Override default header CTA label. */
  headerCtaLabel?: string;
  /** Override default header CTA href. */
  headerCtaHref?: string;
  /** Prefer click handler over navigation (e.g. Download Blueprint). */
  headerCtaOnClick?: () => void;
  headerCtaDisabled?: boolean;
  /** Soft header CTA fill — yellow or black Subscribe-style. */
  headerCtaSoftVariant?: "brand" | "dark";
  /** Replaces default marketing nav (e.g. blueprint delivery page). */
  headerNavItems?: GoutiV2NavItem[];
  footerQuickLinks?: boolean;
  headerBrandLinked?: boolean;
}) {
  return (
    <div className="gouti-v2 landing-soft">
      {header !== undefined ? (
        header
      ) : (
        <GoutiV2Header
          basePath={BASE}
          ctaLabel={headerCtaLabel}
          ctaHref={headerCtaHref}
          ctaOnClick={headerCtaOnClick}
          ctaDisabled={headerCtaDisabled}
          ctaSoftVariant={headerCtaSoftVariant}
          ctaBrand
          ctaSoft
          navItems={headerNavItems}
          brandLinked={headerBrandLinked}
        />
      )}

      <div
        className={`l2-intro-band l2-intro-band--blog${showIntro ? "" : " l2-intro-band--blog-post"}${bandClassName ? ` ${bandClassName}` : ""}`}
      >
        {showIntro ? (
          <LandingIntro
            sideDecor={sideDecor}
            sideDecorPair={sideDecorPair}
            sideDecorMobileLeftMirror={sideDecorMobileLeftMirror}
            showDecor={showDecor}
            badge={badge}
            title={title}
            lead={lead}
            nudgeCopy={nudgeCopy}
            showNudge={showNudge}
            showNudgeHeart={showNudgeHeart}
            nudgeArrow={nudgeArrow}
            sectionId={sectionId ?? "blog"}
            cta={cta ?? <NewsletterOptIn source="landing2_blog" />}
          />
        ) : null}

        <div
          className={`l2-blog-band__body${bodyClassName ? ` ${bodyClassName}` : ""}`}
        >
          {children}
        </div>
      </div>

      {footerVariant === "slim" ? (
        <Landing2SlimFooter
          basePath={BASE}
          showQuickLinks={footerQuickLinks}
        />
      ) : (
        <GoutiV2Footer basePath={BASE} />
      )}

      {showJoinPopup ? <Landing2BlogJoinPopup /> : null}
    </div>
  );
}
