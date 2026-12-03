import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import {
  BLUEPRINT_ACCESS_COOKIE,
  publicIdFromBlueprintAccessToken,
} from "@/lib/blueprint-session";
import { blueprintPath } from "@/lib/craft-report";
import ReportPages3Chrome from "@/components/gouti/report-pages-3/ReportPages3Chrome";
import ReportPages3Template from "@/components/gouti/report-pages-3/ReportPages3Template";
import {
  mapSubmissionToReportData,
  type StoredReportJson,
} from "@/lib/report-mapper";
import { toTwoPageReportData } from "@/lib/report-two-page";
import { getSubmissionForReportPage } from "@/lib/submissions";

export const dynamic = "force-dynamic";

/**
 * Personalized Blueprint delivery (post-purchase + sign-in return).
 * Replaces `/report/[id]`.
 */
export default async function BlueprintDeliveryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = await getSubmissionForReportPage(id);

  if (!submission) {
    return notFound();
  }

  if (submission.report_status !== "ready" || !submission.report_json) {
    redirect(`/progress?submission_id=${encodeURIComponent(id)}`);
  }

  const jar = await cookies();
  const accessId = publicIdFromBlueprintAccessToken(
    jar.get(BLUEPRINT_ACCESS_COOKIE)?.value,
  );
  if (accessId !== submission.public_id) {
    const returnTo = blueprintPath(submission.public_id);
    redirect(
      `/signin?return=${encodeURIComponent(returnTo)}`,
    );
  }

  const reportData = mapSubmissionToReportData(
    submission,
    submission.report_json as StoredReportJson,
  );
  const twoPage = toTwoPageReportData(reportData);
  const userName = submission.name || "Creator";

  return (
    <ReportPages3Chrome
      userName={userName}
      submissionId={submission.public_id}
      initialReviewShared={submission.hasReview}
      useSiteHeader
      introVariant="blog"
    >
      <ReportPages3Template
        data={twoPage}
        showDeckChrome={false}
        enablePageFlip={false}
        page2Illusion
      />
    </ReportPages3Chrome>
  );
}