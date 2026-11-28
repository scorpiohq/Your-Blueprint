import type { Metadata } from "next";
import ReportPages3Chrome from "@/components/gouti/report-pages-3/ReportPages3Chrome";
import ReportPages3Template from "@/components/gouti/report-pages-3/ReportPages3Template";
import { previewTwoPageData } from "@/lib/report-two-page";

export const metadata: Metadata = {
  title: "Blueprint design (WIP)",
  robots: { index: false, follow: false },
};

/**
 * Live delivery shell + Lewis sample data — same props as `/blueprint/[id]`.
 * Work here; ship by changing shared components (not a one-off fork).
 */
export default function GoutiBlueprintDesignPage() {
  const userName = previewTwoPageData.name;

  return (
    <ReportPages3Chrome
      userName={userName}
      submissionId="gouti-blueprint-design-preview"
      useSiteHeader
      introVariant="blog"
    >
      <ReportPages3Template
        data={previewTwoPageData}
        showDeckChrome={false}
        enablePageFlip={false}
        page2Illusion
      />
    </ReportPages3Chrome>
  );
}