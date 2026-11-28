"use client";

import Image from "next/image";
import SoftCta from "@/components/gouti/landing2/SoftCta";

export default function ReportPages3Toolbar({
  downloadLabel,
  downloadDisabled,
  onDownload,
  onOpen,
}: {
  downloadLabel: string;
  downloadDisabled?: boolean;
  onDownload: () => void;
  onOpen: () => void;
}) {
  return (
    <header className="l2-report-page3-toolbar" aria-label="Report actions">
      <div className="l2-report-page3-toolbar__shell">
        <div className="l2-report-page3-toolbar__slot l2-report-page3-toolbar__slot--start">
          <SoftCta
            variant="dark"
            disabled={downloadDisabled}
            onClick={onDownload}
            className="l2-report-page3-toolbar__cta"
          >
            {downloadLabel}
          </SoftCta>
        </div>

        <div className="l2-report-page3-toolbar__brand">
          <Image
            src="/logo-dp.svg"
            alt="Your Blueprint"
            width={40}
            height={40}
            className="l2-report-page3-toolbar__logo"
            priority
          />
        </div>

        <div className="l2-report-page3-toolbar__slot l2-report-page3-toolbar__slot--end">
          <SoftCta
            variant="brand"
            onClick={onOpen}
            className="l2-report-page3-toolbar__cta"
          >
            Open
          </SoftCta>
        </div>
      </div>
    </header>
  );
}