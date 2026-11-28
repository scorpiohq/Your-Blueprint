import type { Metadata } from "next";
import AgentationDev from "@/components/AgentationDev";
import "drawably/style.css";
import "@/app/gouti/landing/landing.css";
import "@/app/gouti/gouti-v2.css";
import "@/app/landing/landing-soft.css";
import "@/app/landing2-flow.css";

export const metadata: Metadata = {
  title: "Sign in | Your Blueprint",
  description: "Enter your name & email to open your Blueprint again.",
  robots: { index: false, follow: true },
};

export default function SignInLayout({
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