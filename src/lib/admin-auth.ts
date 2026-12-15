import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "aagan_admin";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 8;

export function adminConfigurationReady() {
  return (
    (process.env.ADMIN_PASSWORD?.length ?? 0) >= 16 &&
    (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32
  );
}

export function passwordMatches(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || candidate.length !== expected.length) return false;

  return timingSafeEqual(Buffer.from(candidate), Buffer.from(expected));
}

export function createAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");

  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS;
  const signature = createHmac("sha256", secret)
    .update(String(expiresAt))
    .digest("base64url");
  return { token: `${expiresAt}.${signature}`, maxAge: SESSION_LIFETIME_SECONDS };
}

export function hasAdminSession(request: NextRequest) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!secret || !token) return false;

  const [expiresAtText, signature, ...rest] = token.split(".");
  if (!expiresAtText || !signature || rest.length > 0) return false;

  const expiresAt = Number(expiresAtText);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expected = createHmac("sha256", secret)
    .update(expiresAtText)
    .digest("base64url");
  const receivedBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  return (
    receivedBytes.length === expectedBytes.length &&
    timingSafeEqual(receivedBytes, expectedBytes)
  );
}
