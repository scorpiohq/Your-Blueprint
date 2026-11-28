"use client";

import { useRouter } from "next/navigation";
import { journeyFadeTo } from "@/components/gouti/journeyFade";
import { DrawablyButton } from "@/components/gouti/v2/Drawably";

/**
 * Brand yellow Drawably CTA — used on /landing (and gouti hero).
 */
export default function DrawablyCta({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const router = useRouter();

  return (
    <DrawablyButton
      variant="solid"
      stroke="#1a1a1a"
      fill="rgb(255, 201, 64)"
      width={0.5}
      className={`drawably-cta ${className}`.trim()}
      type="button"
      onClick={() => journeyFadeTo(href, router, { durationMs: 420 })}
    >
      {children}
    </DrawablyButton>
  );
}
