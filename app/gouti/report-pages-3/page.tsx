/**
 * Sandbox #3 — 2-page deck archive (page 2 experiment).
 * Design archive; delivery lives at /blueprint/[id].
 */
"use client";

import ReportPages3Chrome from "@/components/gouti/report-pages-3/ReportPages3Chrome";
import ReportPages3Template from "@/components/gouti/report-pages-3/ReportPages3Template";
import { previewTwoPageData } from "@/lib/report-two-page";

export default function ReportPagesPreviewPage() {
  return (
    <ReportPages3Chrome userName={previewTwoPageData.name}>
      <ReportPages3Template data={previewTwoPageData} />
    </ReportPages3Chrome>
  );
}