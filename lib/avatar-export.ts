import { readFileSync } from "fs";
import path from "path";

export function extractRasterDataUrlFromSvgFile(svgFilePath: string): string | null {
  const svg = readFileSync(svgFilePath, "utf8");
  const match = svg.match(/xlink:href="(data:image\/[^;]+;base64,[^"]+)"/);
  return match?.[1] ?? null;
}

export function resolveLocalAvatarSvgPath(profileImageUrl: string): string | null {
  if (!profileImageUrl.startsWith("/avatars/") || !profileImageUrl.endsWith(".svg")) {
    return null;
  }

  return path.join(process.cwd(), "public", profileImageUrl);
}

const RASTER_EXT = new Set([".png", ".webp", ".jpg", ".jpeg"]);

export function resolveLocalAvatarPath(profileImageUrl: string): string | null {
  if (!profileImageUrl.startsWith("/avatars/")) {
    return null;
  }

  const ext = path.extname(profileImageUrl).toLowerCase();
  if (ext !== ".svg" && !RASTER_EXT.has(ext)) {
    return null;
  }

  return path.join(process.cwd(), "public", profileImageUrl);
}

/** Data URL for PDF embed — SVG unwraps inner raster; PNG/WebP/JPEG read as-is. */
export function avatarFileToDataUrl(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".svg") {
    return extractRasterDataUrlFromSvgFile(filePath);
  }

  if (!RASTER_EXT.has(ext)) {
    return null;
  }

  const buf = readFileSync(filePath);
  const mime =
    ext === ".jpg" || ext === ".jpeg"
      ? "image/jpeg"
      : ext === ".webp"
        ? "image/webp"
        : "image/png";

  return `data:${mime};base64,${buf.toString("base64")}`;
}
