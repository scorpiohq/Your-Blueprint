import { NextResponse } from "next/server";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Create a Beehiiv subscription (double opt-in).
 * Requires BEEHIIV_API_KEY + BEEHIIV_PUBLICATION_ID.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      source?: string;
    };

    const email = body.email?.trim().toLowerCase() ?? "";
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Not a valid email. Try again." },
        { status: 400 },
      );
    }

    const apiKey = process.env.BEEHIIV_API_KEY?.trim();
    const publicationId = process.env.BEEHIIV_PUBLICATION_ID?.trim();

    if (!apiKey || !publicationId) {
      console.error(
        "[newsletter/subscribe] Missing BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID",
      );
      return NextResponse.json(
        { error: "Newsletter is not configured yet." },
        { status: 503 },
      );
    }

    const source = body.source?.trim() || "website";

    const beehiivRes = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          reactivate_existing: false,
          send_welcome_email: true,
          double_opt_override: "on",
          utm_source: source,
          utm_medium: "newsletter_form",
          referring_site: "your-blueprint",
        }),
      },
    );

    if (beehiivRes.status === 429) {
      return NextResponse.json(
        { error: "Too many requests. Try again in a moment." },
        { status: 429 },
      );
    }

    // 409 / already subscribed — treat as success so UI shows check-inbox copy
    if (beehiivRes.ok || beehiivRes.status === 409) {
      return NextResponse.json({ success: true, email });
    }

    const errText = await beehiivRes.text().catch(() => "");
    console.error(
      "[newsletter/subscribe] Beehiiv error",
      beehiivRes.status,
      errText,
    );

    return NextResponse.json(
      { error: "Could not subscribe. Try again." },
      { status: 502 },
    );
  } catch (error) {
    console.error("[newsletter/subscribe]", error);
    return NextResponse.json(
      { error: "Could not subscribe. Try again." },
      { status: 500 },
    );
  }
}
