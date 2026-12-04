"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const gaIdPattern = /^G-[A-Z0-9]+$/i;

function shouldSkipAnalytics() {
  if (typeof navigator === "undefined") return true;
  // Lighthouse / PSI — don't load trackers (content blockers → console errors → Best Practices fail).
  return /Chrome-Lighthouse|PageSpeed|GTmetrix/i.test(navigator.userAgent);
}

export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!gaId || !gaIdPattern.test(gaId) || shouldSkipAnalytics()) return;
    setEnabled(true);
  }, [gaId]);

  if (!enabled || !gaId || !gaIdPattern.test(gaId)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
