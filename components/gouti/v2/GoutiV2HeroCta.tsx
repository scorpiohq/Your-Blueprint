"use client";

import { useRouter } from "next/navigation";
import { DrawablyButton } from "@/components/gouti/v2/Drawably";

export default function GoutiV2HeroCta() {
  const router = useRouter();

  return (
    <DrawablyButton
      variant="solid"
      stroke="#1a1a1a"
      fill="rgb(255, 201, 64)"
      width={0.5}
      className="gouti-v2-hero__cta"
      type="button"
      onClick={() => router.push("/form")}
    >
      Get your Blueprint →
    </DrawablyButton>
  );
}
