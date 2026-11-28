"use client";

import JourneyEnter from "@/components/gouti/JourneyEnter";
import ReportReadyHero from "@/components/gouti/ReportReadyHero";
import ReportPageShell from "@/components/ReportPageShell";

const USER_NAME = "Lewis Hamilton";
const GIFT_HREF = "/gouti/prompt?name=Lewis%20Hamilton";

export default function ReportPagesPreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <JourneyEnter bg="#F7F7F7" className="min-h-screen">
      <ReportPageShell
        userName={USER_NAME}
        showIntro={false}
        showPeekCaption={false}
        feedbackAsPopup
        actionsBelowReport
        footerSurface="soft"
        shellClassName="bg-[#F7F7F7]"
        giftHref={GIFT_HREF}
        reportHref="/gouti/report-pages"
        showGiftLink={false}
        contentClassName="!pt-0"
        /* Two stacked pages: inset + page1 + gap + page2 + bottom air */
        reportDesignHeight={80 + 3365 + 56 + 3365 + 80}
        aboveContent={
          <ReportReadyHero userName={USER_NAME} giftHref={GIFT_HREF} />
        }
      >
        {children}
      </ReportPageShell>
    </JourneyEnter>
  );
}
