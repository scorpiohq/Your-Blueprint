import type { Metadata } from "next";
import AgentationDev from "@/components/AgentationDev";
import "drawably/style.css";
import "@/app/gouti/landing/landing.css";
import "@/app/gouti/gouti-v2.css";
import "@/app/landing/landing-soft.css";
import "@/app/landing2-flow.css";

export const metadata: Metadata = {
  title: {
    absolute: "Your Blueprint",
  },
  description:
    "Your Personalized Creator Blueprint — clear direction, one real next step, built for you.",
};

export default function SiteMarketingLayout({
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