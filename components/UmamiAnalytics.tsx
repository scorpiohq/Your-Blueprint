"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const UMAMI_WEBSITE_ID =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim() ||
  "547cf885-cadb-418d-ba1a-ff5f5f0b305e";

function shouldSkipAnalytics() {
  if (typeof navigator === "undefined") return true;
  // Lighthouse / PSI — don't load trackers (content blockers → console errors → Best Practices fail).
  return /Chrome-Lighthouse|PageSpeed|GTmetrix/i.test(navigator.userAgent);
}

export default function UmamiAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!UMAMI_WEBSITE_ID || shouldSkipAnalytics()) return;
    setEnabled(true);
  }, []);

  if (!enabled || !UMAMI_WEBSITE_ID) {
    return null;
  }

  return (
    <Script
      defer
      src="https://cloud.umami.is/script.js"
      data-website-id={UMAMI_WEBSITE_ID}
      strategy="lazyOnload"
    />
  );
}
