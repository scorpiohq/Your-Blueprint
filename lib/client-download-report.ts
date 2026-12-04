import { shareOrOpenPdf } from "@/lib/client-capture-report-pdf";
import { isIosDevice } from "@/lib/report-print-device";

export function getReportPrintUrl(submissionId?: string) {
  const params = new URLSearchParams({ print: "1" });

  if (submissionId) {
    params.set("submission_id", submissionId);
  }

  return `/blueprint-export?${params.toString()}`;
}

function sanitizeSlug(name: string) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "blueprint"
  );
}

function fileNameFromContentDisposition(
  header: string | null,
  fallback: string,
) {
  if (!header) return fallback;
  const quoted = header.match(/filename="([^"]+)"/i);
  if (quoted?.[1]) return quoted[1];
  const plain = header.match(/filename=([^;\s]+)/i);
  return plain?.[1] ?? fallback;
}

const PDF_API_TIMEOUT_MS = 120_000;

async function requestPdf(query: string) {
  return fetch(`/api/download-report-pdf?${query}`, {
    credentials: "include",
    signal: AbortSignal.timeout(PDF_API_TIMEOUT_MS),
  });
}

async function downloadPdfResponse(
  res: Response,
  fallbackFileName: string,
): Promise<"ok" | "retry" | "fail"> {
  if (!res.ok) {
    if (res.status >= 500) return "retry";
    return "fail";
  }

  const type = res.headers.get("Content-Type") ?? "";
  if (!type.includes("pdf")) return "fail";

  const blob = await res.blob();
  const fileName = fileNameFromContentDisposition(
    res.headers.get("Content-Disposition"),
    fallbackFileName,
  );
  await shareOrOpenPdf(blob, fileName);
  return "ok";
}

/** Server-rendered Puppeteer PDF when Chrome/API is available. */
export async function fetchServerReportPdf(
  submissionId: string,
  fallbackFileName: string,
): Promise<boolean> {
  let lastError = "PDF request failed";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await requestPdf(
        `submission_id=${encodeURIComponent(submissionId)}`,
      );

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        lastError = payload?.error ?? `PDF API returned ${res.status}`;
        if (res.status >= 500 && attempt === 0) {
          await new Promise((r) => setTimeout(r, 1500));
          continue;
        }
        return false;
      }

      const result = await downloadPdfResponse(res, fallbackFileName);
      if (result === "ok") return true;
      lastError = "Server did not return a PDF";
      return false;
    } catch (error) {
      lastError =
        error instanceof Error ? error.message : "PDF request failed";
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
    }
  }

  if (process.env.NODE_ENV === "development") {
    console.error("[blueprint-pdf]", lastError);
  }

  return false;
}

/** Sample / design preview PDF (no real submission). */
export async function fetchPreviewReportPdf(
  fallbackFileName: string,
): Promise<boolean> {
  try {
    const res = await requestPdf(
      `preview=1&name=${encodeURIComponent(
        sanitizeSlug(fallbackFileName.replace(/\.pdf$/i, "")),
      )}`,
    );
    const result = await downloadPdfResponse(res, fallbackFileName);
    return result === "ok";
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        "[blueprint-pdf]",
        error instanceof Error ? error.message : "Preview PDF failed",
      );
    }
    return false;
  }
}

/**
 * Primary: server Puppeteer PDF (`/api/download-report-pdf`) on all devices,
 * including iPhone (Safari opens the PDF viewer so they can Save to Files).
 * Fallback: `/blueprint-export` + Save PDF (html-to-image + jsPDF).
 */
export async function downloadReportPdf({
  userName,
  submissionId,
}: {
  userName: string;
  submissionId?: string;
}) {
  const fallbackName = `${sanitizeSlug(userName)}-creator-blueprint.pdf`;
  const url = getReportPrintUrl(submissionId);

  if (submissionId) {
    const served = await fetchServerReportPdf(submissionId, fallbackName);
    if (served) return;
  } else {
    const served = await fetchPreviewReportPdf(fallbackName);
    if (served) return;
  }

  // Fallback when server Chromium fails.
  if (isIosDevice()) {
    window.location.assign(url);
    return;
  }

  const printWindow = window.open(url, "blueprint-print");
  if (!printWindow) {
    window.location.assign(url);
  }
}