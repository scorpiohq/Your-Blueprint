import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ReportPages3Template from "@/components/gouti/report-pages-3/ReportPages3Template";
import ReportPdfSave from "@/components/ReportPdfSave";
import ReportPreviewFit from "@/components/ReportPreviewFit";
import {
  mapSubmissionToReportData,
  type StoredReportJson,
} from "@/lib/report-mapper";
import { previewReportData } from "@/lib/report-preview-data";
import { toTwoPageReportData } from "@/lib/report-two-page";
import { getSubmissionForReportPage } from "@/lib/submissions";

export const dynamic = "force-dynamic";

function ExportFrame({
  shouldPrint,
  captureOnly,
  children,
}: {
  shouldPrint: boolean;
  captureOnly: boolean;
  children: ReactNode;
}) {
  if (shouldPrint || captureOnly) {
    return (
      <div className="report-print-page">
        {shouldPrint ? <ReportPdfSave /> : null}
        <div className="blueprint-export-capture">{children}</div>
      </div>
    );
  }

  return (
    <div className="report-print-page">
      <ReportPreviewFit />
      <div className="report-print-preview">
        <div className="report-print-sheet">
          <div className="report-print-fit">
            <div className="blueprint-export-mode bg-white">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function BlueprintExportPage({
  searchParams,
}: {
  searchParams: Promise<{
    submission_id?: string;
    origin?: string;
    print?: string;
    capture?: string;
  }>;
}) {
  const { submission_id: submissionId, print, capture } = await searchParams;
  const shouldPrint = print === "1";
  const captureOnly = capture === "1";

  if (!submissionId) {
    return (
      <ExportFrame shouldPrint={shouldPrint} captureOnly={captureOnly}>
        <ReportPages3Template
          data={toTwoPageReportData(previewReportData)}
          exportMode
          singlePage
        />
      </ExportFrame>
    );
  }

  const submission = await getSubmissionForReportPage(submissionId);

  if (
    !submission ||
    submission.report_status !== "ready" ||
    !submission.report_json
  ) {
    notFound();
  }

  const reportData = mapSubmissionToReportData(
    submission,
    submission.report_json as StoredReportJson,
  );

  return (
    <ExportFrame shouldPrint={shouldPrint} captureOnly={captureOnly}>
      <ReportPages3Template
        data={toTwoPageReportData(reportData)}
        exportMode
        singlePage
      />
    </ExportFrame>
  );
}