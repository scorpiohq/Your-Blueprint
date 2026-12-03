import { NextResponse } from "next/server";
import { webhooks } from "@polar-sh/sdk/2026-10";
import {
  markSubmissionPaid,
  triggerReportGeneration,
} from "@/lib/submissions";

export const runtime = "nodejs";

function webhookHeaders(request: Request): Record<string, string> {
  return {
    "webhook-id": request.headers.get("webhook-id") ?? "",
    "webhook-timestamp": request.headers.get("webhook-timestamp") ?? "",
    "webhook-signature": request.headers.get("webhook-signature") ?? "",
  };
}

export async function POST(request: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { error: "POLAR_WEBHOOK_SECRET is not set" },
      { status: 500 },
    );
  }

  const rawBody = await request.text();

  let event: Awaited<ReturnType<typeof webhooks.validateEvent>>;
  try {
    event = await webhooks.validateEvent(
      rawBody,
      webhookHeaders(request),
      secret,
    );
  } catch (error) {
    if (error instanceof webhooks.PolarWebhookVerificationError) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }
    if (error instanceof webhooks.PolarWebhookUnknownTypeError) {
      return NextResponse.json({ received: true }, { status: 202 });
    }
    return NextResponse.json({ error: "Invalid webhook" }, { status: 400 });
  }

  if (event.type !== "order.paid") {
    return NextResponse.json({ received: true }, { status: 202 });
  }

  const submissionId = event.data.metadata?.submission_id;
  if (typeof submissionId !== "string" || !submissionId.trim()) {
    return NextResponse.json(
      { error: "Missing submission_id in order metadata" },
      { status: 400 },
    );
  }

  try {
    await markSubmissionPaid(submissionId.trim());
    triggerReportGeneration(submissionId.trim());
    return NextResponse.json({ received: true }, { status: 202 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update submission";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
