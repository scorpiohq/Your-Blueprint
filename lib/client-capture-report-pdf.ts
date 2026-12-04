import { toCanvas } from "html-to-image";
import { jsPDF } from "jspdf";
import { isIosDevice } from "@/lib/report-print-device";
import {
  BLUEPRINT_EXPORT_HEIGHT,
  BLUEPRINT_EXPORT_WIDTH,
} from "@/lib/blueprint-export-dimensions";

function getPdfFileName() {
  const heading = document.querySelector("#report-pdf-source h1");
  const name = heading?.textContent?.trim().replace(/\s+/g, "-").toLowerCase();
  return name ? `${name}-blueprint.pdf` : "your-blueprint.pdf";
}

function toAbsoluteUrl(href: string) {
  try {
    return new URL(href, window.location.origin).href;
  } catch {
    return href;
  }
}

function addReportLinks(
  pdf: jsPDF,
  source: HTMLElement,
  pageW: number,
  pageH: number,
) {
  const sourceRect = source.getBoundingClientRect();
  if (sourceRect.width === 0 || sourceRect.height === 0) return;

  const links = source.querySelectorAll("a[href]");

  for (const link of links) {
    if (!(link instanceof HTMLAnchorElement)) continue;

    const href = toAbsoluteUrl(link.href || link.getAttribute("href") || "");
    if (!href.startsWith("http")) continue;

    const rect = link.getBoundingClientRect();
    const x = ((rect.left - sourceRect.left) / sourceRect.width) * pageW;
    const y = ((rect.top - sourceRect.top) / sourceRect.height) * pageH;
    const width = (rect.width / sourceRect.width) * pageW;
    const height = (rect.height / sourceRect.height) * pageH;

    if (width < 2 || height < 2) continue;

    pdf.link(x, y, width, height, { url: href });
  }
}

export async function captureReportPdfBlob() {
  const source = document.querySelector("#report-pdf-source");

  if (!(source instanceof HTMLElement)) {
    throw new Error("Report is not ready yet.");
  }

  await document.fonts.ready;

  const images = Array.from(source.querySelectorAll("img"));
  await Promise.all(
    images.map((image) => {
      if (image.complete) {
        return image.decode?.().catch(() => undefined) ?? Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        image.addEventListener("load", () => resolve(), { once: true });
        image.addEventListener("error", () => resolve(), { once: true });
      });
    }),
  );

  const expectedW = source.offsetWidth || BLUEPRINT_EXPORT_WIDTH;
  const expectedH = source.offsetHeight || BLUEPRINT_EXPORT_HEIGHT;

  const canvas = await toCanvas(source, {
    cacheBust: true,
    pixelRatio: 2,
    width: expectedW,
    height: expectedH,
    backgroundColor: "#f4f0ef",
  });

  const imgW = canvas.width;
  const imgH = canvas.height;

  // Same canvas size as Puppeteer (full cream frame), not shrunk to A4.
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "px",
    format: [imgW, imgH],
    compress: true,
    hotfixes: ["px_scaling"],
  });

  const image = canvas.toDataURL("image/png");
  pdf.addImage(image, "PNG", 0, 0, imgW, imgH, undefined, "FAST");
  addReportLinks(pdf, source, imgW, imgH);

  return {
    blob: pdf.output("blob"),
    fileName: getPdfFileName(),
  };
}

export async function shareOrOpenPdf(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);

  // iOS: after a long async PDF fetch, Web Share often loses user activation.
  // Opening the blob in Safari's PDF viewer is the reliable save path
  // (Share → Save to Files). Don't revoke the URL — Safari needs it.
  if (isIosDevice()) {
    window.location.assign(url);
    return;
  }

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
