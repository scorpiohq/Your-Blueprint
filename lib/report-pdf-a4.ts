/** How the blueprint bitmap is fitted onto A4 (jsPDF client fallback). */
export const PDF_PAGE_W_MM = 210;
export const PDF_PAGE_H_MM = 297;

/** Letterbox on A4 — entire blueprint visible (no edge crop). */
export function blueprintPdfPlacement(
  imgWidthPx: number,
  imgHeightPx: number,
) {
  const pageAspect = PDF_PAGE_W_MM / PDF_PAGE_H_MM;
  const imgAspect = imgWidthPx / imgHeightPx;

  let drawW = PDF_PAGE_W_MM;
  let drawH = PDF_PAGE_H_MM;

  if (imgAspect > pageAspect) {
    drawH = PDF_PAGE_W_MM / imgAspect;
  } else {
    drawW = PDF_PAGE_H_MM * imgAspect;
  }

  return {
    x: (PDF_PAGE_W_MM - drawW) / 2,
    y: (PDF_PAGE_H_MM - drawH) / 2,
    w: drawW,
    h: drawH,
  };
}

export function puppeteerPdfScale(cardWidthPx: number, cardHeightPx: number) {
  const A4_WIDTH_PX = 794;
  const A4_HEIGHT_PX = 1123;
  return Math.min(
    A4_WIDTH_PX / cardWidthPx,
    A4_HEIGHT_PX / cardHeightPx,
  );
}

export function puppeteerCenteredMargins(
  cardWidthPx: number,
  cardHeightPx: number,
  scale: number,
) {
  const A4_WIDTH_PX = 794;
  const A4_HEIGHT_PX = 1123;
  const contentWidth = cardWidthPx * scale;
  const contentHeight = cardHeightPx * scale;
  const marginX = Math.max(0, (A4_WIDTH_PX - contentWidth) / 2);
  const marginY = Math.max(0, (A4_HEIGHT_PX - contentHeight) / 2);

  return {
    top: `${marginY}px`,
    right: `${marginX}px`,
    bottom: `${marginY}px`,
    left: `${marginX}px`,
  };
}