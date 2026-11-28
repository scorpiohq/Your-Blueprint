import type { Metadata } from "next";
import AgentationDev from "@/components/AgentationDev";
import "drawably/style.css";
import "./landing3.css";

export const metadata: Metadata = {
  title: "Landing 3 (Excalidraw-inspired)",
  robots: { index: false, follow: false },
};

/**
 * Sandbox at /landing3 — Excalidraw+-inspired full page for Your Blueprint.
 * Moved from /landing2. Safe to iterate.
 */
export default function Landing3Layout({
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
