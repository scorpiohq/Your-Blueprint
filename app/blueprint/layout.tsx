import type { Metadata } from "next";
import BlueprintJourneyFadeIn from "@/components/BlueprintJourneyFadeIn";
import "@/app/gouti/landing/landing.css";
import "@/app/gouti/gouti-v2.css";
import "@/app/landing/landing-soft.css";
import "@/app/landing2-flow.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Blueprint delivery — shared soft chrome styles (no public index route). */
export default function BlueprintLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BlueprintJourneyFadeIn />
      {children}
    </>
  );
}