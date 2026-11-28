import { NextResponse } from "next/server";
import { markCheckoutStarted } from "@/lib/abandoned-checkout-emails";
import { createCheckoutUrl } from "@/lib/checkout";
import { isCraftSkipPaymentEnabled } from "@/lib/craft-report";
import {
  getPendingSubmissionForCheckout,
  markSubmissionPaid,
  triggerReportGeneration,
} from "@/lib/submissions";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      submissionId?: string;
      journey?: string;
      skipPayment?: boolean;
    };

    const publicId = body.submissionId?.trim() || "";
    const submission = await getPendingSubmissionForCheckout(publicId);

    if (!submission) {
      return NextResponse.json(
        { error: "Submission not found." },
        { status: 404 },
      );
    }

    if (submission.paymentStatus === "paid") {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        progressUrl: `/progress?submission_id=${submission.publicId}`,
      });
    }

    // Form2 craft trials — mark paid + generate, no Lemon checkout.
    if (body.skipPayment === true) {
      if (!isCraftSkipPaymentEnabled()) {
        return NextResponse.json(
          {
            error:
              "Craft skip-payment is off. Set NEXT_PUBLIC_CRAFT_SKIP_PAYMENT=1 or run in development.",
          },
          { status: 403 },
        );
      }

      await markSubmissionPaid(submission.id);
      triggerReportGeneration(submission.id);

      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        skippedPayment: true,
        progressUrl: `/progress?submission_id=${submission.publicId}`,
      });
    }

    await markCheckoutStarted(submission.id);

    const { checkoutUrl, provider } = await createCheckoutUrl({
      request,
      submissionId: submission.id,
      publicId: submission.publicId,
      email: submission.email,
      name: submission.name,
      isGoutiJourney: body.journey !== "default",
    });

    return NextResponse.json({
      success: true,
      checkoutUrl,
      submissionId: submission.publicId,
      provider,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to start checkout";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
