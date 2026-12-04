"use client";

import { useEffect, useState } from "react";
import {
  captureReportPdfBlob,
  shareOrOpenPdf,
} from "@/lib/client-capture-report-pdf";
import {
  fetchPreviewReportPdf,
  fetchServerReportPdf,
} from "@/lib/client-download-report";
import { isIosDevice } from "@/lib/report-print-device";

function getSubmissionIdFromLocation() {
  if (typeof window === "undefined") return undefined;
  return new URLSearchParams(window.location.search).get("submission_id")?.trim();
}

export default function ReportPdfSave() {
  const [phase, setPhase] = useState<"idle" | "saving" | "error" | "server">(
    "idle",
  );
  const [ios, setIos] = useState(false);
  const [needsFallback, setNeedsFallback] = useState(false);

  useEffect(() => {
    setIos(isIosDevice());

    const submissionId = getSubmissionIdFromLocation();
    let cancelled = false;

    (async () => {
      setPhase("server");
      const ok = submissionId
        ? await fetchServerReportPdf(submissionId, "your-blueprint.pdf")
        : await fetchPreviewReportPdf("your-blueprint.pdf");
      if (cancelled) return;
      if (ok) {
        setPhase("idle");
        return;
      }
      setNeedsFallback(true);
      setPhase("idle");
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSave() {
    if (phase === "saving") return;

    setPhase("saving");
    try {
      const submissionId = getSubmissionIdFromLocation();
      const ok = submissionId
        ? await fetchServerReportPdf(submissionId, "your-blueprint.pdf")
        : await fetchPreviewReportPdf("your-blueprint.pdf");
      if (ok) {
        setPhase("idle");
        return;
      }

      const { blob, fileName } = await captureReportPdfBlob();
      await shareOrOpenPdf(blob, fileName);
      setPhase("idle");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        setPhase("idle");
        return;
      }
      setPhase("error");
    }
  }

  if (phase === "server") {
    return (
      <div className="report-pdf-save">
        <button type="button" disabled>
          Preparing PDF…
        </button>
        <p>
          {ios
            ? "Generating your Blueprint… Safari will open it next."
            : "Generating your Blueprint PDF…"}
        </p>
      </div>
    );
  }

  if (!needsFallback) {
    return null;
  }

  return (
    <div className="report-pdf-save">
      <button type="button" onClick={handleSave} disabled={phase === "saving"}>
        {phase === "error"
          ? "Try save again"
          : phase === "saving"
            ? "Saving PDF…"
            : "Save PDF"}
      </button>
      <p>
        {ios
          ? "Tap Save PDF. When it opens, use Share → Save to Files."
          : "Click Save PDF to download a copy."}
      </p>
    </div>
  );
}
