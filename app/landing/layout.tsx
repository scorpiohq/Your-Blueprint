import type { Metadata } from "next";
import AgentationDev from "@/components/AgentationDev";
import "drawably/style.css";
import "@/app/gouti/landing/landing.css";
import "@/app/gouti/gouti-v2.css";
import "./landing-soft.css";

export const metadata: Metadata = {
  title: "Landing (soft)",
  robots: { index: false, follow: false },
};

/**
 * Soft landing at /landing — Drawably CTAs + gouti header/footer.
 * Live `/` stays brutal; /gouti stays WIP canvas.
 */
export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <AgentationDev />
    </>
  );
}
