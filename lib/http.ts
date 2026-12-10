import { NextResponse } from "next/server";
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const url = new URL(request.url);
  return (
    origin === url.origin ||
    new URL(origin).host === request.headers.get("host") ||
    new URL(origin).host === request.headers.get("x-forwarded-host")
  );
}
export async function readBody(request: Request) {
  const text = await request.text();
  if (text.length > 4096) throw new Error("INVALID_INPUT");
  const body = JSON.parse(text);
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new Error("INVALID_INPUT");
  return body;
}
const publicErrors = new Set([
  "INVALID_CARD",
  "WIN_REQUIRED",
  "INVALID_NAME",
  "INVALID_PHONE",
  "ALREADY_CLAIMED",
  "REDEEMED",
  "EXPIRED",
  "INVALID_INPUT",
]);
export function apiError(error: unknown) {
  const code = error instanceof Error ? error.message : "SERVER_ERROR";
  return NextResponse.json(
    { error: publicErrors.has(code) ? code : "SERVER_ERROR" },
    { status: publicErrors.has(code) ? 400 : 500 },
  );
}
