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

async function requestServerPdf(submissionId: string) {
  return fetch(
    `/api/download-report-pdf?submission_id=${encodeURIComponent(submissionId)}`,
    {
      credentials: "include",
      signal: AbortSignal.timeout(PDF_API_TIMEOUT_MS),
    },
  );
}

/** Server-rendered Puppeteer PDF when Chrome/API is available. */
export async function fetchServerReportPdf(
  submissionId: string,
  fallbackFileName: string,
): Promise<boolean> {
  let lastError = "PDF request failed";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await requestServerPdf(submissionId);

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

      const type = res.headers.get("Content-Type") ?? "";
      if (!type.includes("pdf")) {
        lastError = "Server did not return a PDF";
        return false;
      }

      const blob = await res.blob();
      const fileName = fileNameFromContentDisposition(
        res.headers.get("Content-Disposition"),
        fallbackFileName,
      );
      await shareOrOpenPdf(blob, fileName);
      return true;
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

/**
 * Primary: server Puppeteer PDF (`/api/download-report-pdf`).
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

  if (isIosDevice()) {
    window.location.assign(url);
    return;
  }

  if (submissionId) {
    const served = await fetchServerReportPdf(submissionId, fallbackName);
    if (served) return;
    throw new Error(
      "Could not generate your Blueprint PDF. Wait a few seconds and try again.",
    );
  }

  const printWindow = window.open(url, "blueprint-print");

  if (!printWindow) {
    window.location.assign(url);
  }
}