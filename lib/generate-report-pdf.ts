import { existsSync } from "fs";
import type { Browser, Page } from "puppeteer-core";
import puppeteer from "puppeteer-core";
import {
  extractRasterDataUrlFromSvgFile,
  resolveLocalAvatarSvgPath,
} from "@/lib/avatar-export";
import {
  BLUEPRINT_EXPORT_HEIGHT,
  BLUEPRINT_EXPORT_WIDTH,
} from "@/lib/blueprint-export-dimensions";

const CARD_WIDTH = BLUEPRINT_EXPORT_WIDTH;
const CARD_HEIGHT = BLUEPRINT_EXPORT_HEIGHT;
const CAPTURE_BG = "#f4f0ef";

function getAppBaseUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000";
}

function getLocalChromeExecutablePath() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  const macChrome =
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (process.platform === "darwin" && existsSync(macChrome)) {
    return macChrome;
  }

  return undefined;
}

async function launchBrowser(): Promise<Browser> {
  if (process.env.VERCEL === "1") {
    const chromium = (await import("@sparticuz/chromium")).default;
    chromium.setGraphicsMode = false;

    return puppeteer.launch({
      args: await puppeteer.defaultArgs({
        args: chromium.args,
        headless: "shell",
      }),
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  const executablePath = getLocalChromeExecutablePath();
  if (!executablePath) {
    throw new Error(
      "No local Chrome found. Set PUPPETEER_EXECUTABLE_PATH or install Google Chrome.",
    );
  }

  return puppeteer.launch({
    headless: true,
    executablePath,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--font-render-hinting=none",
    ],
  });
}

function getProfileImagePathname(src: string, baseUrl: string) {
  if (src.startsWith(baseUrl)) {
    return src.slice(baseUrl.length);
  }

  try {
    return new URL(src).pathname;
  } catch {
    return src;
  }
}

async function waitForReportAssets(page: Page, baseUrl: string) {
  await page.waitForSelector("#report-pdf-source", { timeout: 30_000 });
  await page.evaluate((origin) => {
    for (const img of document.querySelectorAll("img")) {
      const src = img.getAttribute("src");
      if (src?.startsWith("/")) {
        img.src = `${origin}${src}`;
      }
    }
  }, baseUrl);

  await page.evaluate(() => document.fonts.ready);

  await page.waitForFunction(() => {
    const images = Array.from(document.querySelectorAll("#report-pdf-source img"));
    return images.every((img) => {
      const htmlImg = img as HTMLImageElement;
      return htmlImg.complete && htmlImg.naturalWidth > 0;
    });
  });
}

/** Swap SVG avatar wrapper for embedded high-res PNG — export only, no template edits */
/** Next.js dev-only badge (`#next-logo`) must not appear in customer PDFs. */
async function stripDevOverlays(page: Page) {
  await page.addStyleTag({
    content: `
      #next-logo,
      [data-nextjs-dev-tools-button],
      [data-next-mark],
      [data-nextjs-toast],
      .nextjs-toast {
        display: none !important;
        visibility: hidden !important;
      }
    `,
  });

  await page.evaluate(() => {
    for (const selector of [
      "#next-logo",
      "[data-nextjs-dev-tools-button]",
      "[data-nextjs-toast]",
      ".nextjs-toast",
    ]) {
      document.querySelectorAll(selector).forEach((node) => node.remove());
    }

    for (const child of [...document.body.children]) {
      if (
        child instanceof HTMLElement &&
        !child.classList.contains("report-print-page")
      ) {
        child.remove();
      }
    }
  });
}

async function injectHighResProfileAvatar(page: Page, baseUrl: string) {
  const profileSrc = await page.evaluate(() => {
    const profileImg = Array.from(
      document.querySelectorAll("#report-pdf-source img"),
    ).find(
      (img) =>
        img instanceof HTMLImageElement && img.alt !== "Your Blueprint",
    );

    return profileImg instanceof HTMLImageElement ? profileImg.src : null;
  });

  if (!profileSrc) {
    return;
  }

  const pathname = getProfileImagePathname(profileSrc, baseUrl);
  const svgPath = resolveLocalAvatarSvgPath(pathname);

  if (!svgPath) {
    return;
  }

  const rasterDataUrl = extractRasterDataUrlFromSvgFile(svgPath);

  if (!rasterDataUrl) {
    return;
  }

  await page.evaluate((dataUrl) => {
    const profileImg = Array.from(
      document.querySelectorAll("#report-pdf-source img"),
    ).find(
      (img) =>
        img instanceof HTMLImageElement && img.alt !== "Your Blueprint",
    );

    if (profileImg instanceof HTMLImageElement) {
      profileImg.src = dataUrl;
    }
  }, rasterDataUrl);

  await page.waitForFunction(() => {
    const profileImg = Array.from(
      document.querySelectorAll("#report-pdf-source img"),
    ).find(
      (img) =>
        img instanceof HTMLImageElement && img.alt !== "Your Blueprint",
    ) as HTMLImageElement | undefined;

    return Boolean(profileImg?.complete && profileImg.naturalWidth >= 700);
  });
}

export async function generateReportPdf(
  exportPath: string,
  appBaseUrl?: string,
) {
  const baseUrl = (appBaseUrl || getAppBaseUrl()).replace(/\/$/, "");
  const exportUrl = new URL(exportPath, `${baseUrl}/`);
  exportUrl.searchParams.set("capture", "1");
  exportUrl.searchParams.set("origin", baseUrl);
  const targetUrl = exportUrl.toString();

  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      deviceScaleFactor: 1,
    });
    await page.emulateMediaType("screen");

    await page.goto(targetUrl, {
      waitUntil: "networkidle0",
      timeout: 60_000,
    });

    await waitForReportAssets(page, baseUrl);
    await injectHighResProfileAvatar(page, baseUrl);
    await stripDevOverlays(page);

    await page.evaluate(
      (w, h, bg) => {
        const html = document.documentElement;
        const body = document.body;
        html.style.margin = "0";
        html.style.padding = "0";
        html.style.width = `${w}px`;
        html.style.height = `${h}px`;
        html.style.overflow = "hidden";
        html.style.background = bg;
        body.style.margin = "0";
        body.style.padding = "0";
        body.style.width = `${w}px`;
        body.style.height = `${h}px`;
        body.style.overflow = "hidden";
        body.style.background = bg;
      },
      CARD_WIDTH,
      CARD_HEIGHT,
      CAPTURE_BG,
    );

    // One PDF page at export pixel size — no A4 downscale (avoids edge crop).
    return await page.pdf({
      width: `${CARD_WIDTH}px`,
      height: `${CARD_HEIGHT}px`,
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      preferCSSPageSize: false,
      scale: 1,
    });
  } finally {
    await browser.close();
  }
}
