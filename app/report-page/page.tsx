import type { Metadata } from "next";
import Landing2ReportGiftPage from "@/components/gouti/landing2/Landing2ReportGiftPage";
import "@/app/landing2-flow.css";
import "./report-page.css";

export const metadata: Metadata = {
  title: "Your Blueprint is ready",
  description:
    "Download your Personalized Creator Blueprint — identity, fit, and next moves.",
};

/**
 * Gift / download landing — Marc Lou–style layout with our brand + blueprint pager.
 */
export default function ReportPage() {
  return <Landing2ReportGiftPage />;
}
