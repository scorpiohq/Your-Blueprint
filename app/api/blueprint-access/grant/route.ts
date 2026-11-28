import { NextResponse } from "next/server";
import {
  BLUEPRINT_ACCESS_COOKIE,
  blueprintAccessCookieOptions,
  createBlueprintAccessToken,
} from "@/lib/blueprint-session";
import { getSubmissionForReportPage } from "@/lib/submissions";

/** Grant blueprint view cookie after sign-in or post-purchase progress (paid + ready). */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { submissionId?: string }
    | null;

  const submissionId = body?.submissionId?.trim();
  if (!submissionId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const submission = await getSubmissionForReportPage(submissionId);
  if (
    !submission ||
    submission.payment_status !== "paid" ||
    submission.report_status !== "ready" ||
    !submission.report_json
  ) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const token = createBlueprintAccessToken(submission.public_id);
  if (!token) {
    return NextResponse.json({ ok: false, error: "Session unavailable" }, { status: 503 });
  }

  const response = NextResponse.json({ ok: true, id: submission.public_id });
  response.cookies.set(
    BLUEPRINT_ACCESS_COOKIE,
    token,
    blueprintAccessCookieOptions(),
  );
  return response;
}