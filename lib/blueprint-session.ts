import { createHmac, timingSafeEqual } from "crypto";

export const BLUEPRINT_ACCESS_COOKIE = "yb_blueprint";

const VERSION = "v1";

function sessionSecret() {
  const secret =
    process.env.INTERNAL_API_SECRET?.trim() ||
    process.env.SUPABASE_SECRET_KEY?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV === "development") {
    return "dev-blueprint-access-local-only";
  }
  return "";
}

function sign(publicId: string) {
  const secret = sessionSecret();
  if (!secret || !publicId) return "";
  const payload = `${VERSION}:${publicId}`;
  const mac = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${mac}`;
}

export function createBlueprintAccessToken(publicId: string) {
  return sign(publicId);
}

export function publicIdFromBlueprintAccessToken(
  token: string | undefined,
): string | null {
  if (!token) return null;
  const secret = sessionSecret();
  if (!secret) return null;

  const dot = token.lastIndexOf(".");
  if (dot < 0) return null;

  const payload = token.slice(0, dot);
  if (!payload.startsWith(`${VERSION}:`)) return null;

  const publicId = payload.slice(VERSION.length + 1);
  if (!publicId) return null;

  const expected = sign(publicId);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  if (!timingSafeEqual(a, b)) return null;

  return publicId;
}

export function blueprintAccessCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
  };
}