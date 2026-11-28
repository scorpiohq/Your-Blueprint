import type { Metadata } from "next";
import AgentationDev from "@/components/AgentationDev";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Shared /gouti segment layout (sandbox routes). Not linked from the live homepage.
 */
export default function GoutiSegmentLayout({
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
