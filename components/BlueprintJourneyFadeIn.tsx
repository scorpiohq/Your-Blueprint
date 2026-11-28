"use client";

import { useEffect } from "react";
import { journeyFadeIn } from "@/components/gouti/journeyFade";

/** Clears the white journey overlay after client navigations into /blueprint. */
export default function BlueprintJourneyFadeIn() {
  useEffect(() => {
    journeyFadeIn(320);
  }, []);

  return null;
}