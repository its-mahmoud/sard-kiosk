import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual, createHash } from "node:crypto";
import { transaction } from "@/lib/store";
import { findCoupon, publicCoupon, redeemCoupon } from "@/lib/rewards";
import { apiError, isSameOrigin, readBody } from "@/lib/http";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  try {
    const pin = process.env.SARD_CASHIER_PIN;
    if (!pin || pin.length < 6)
      return NextResponse.json(
        { error: "CASHIER_NOT_CONFIGURED" },
        { status: 503 },
      );
    const body = await readBody(req);
    const incoming = typeof body.pin === "string" ? body.pin : "";
    const authenticated = timingSafeEqual(
      createHash("sha256").update(pin).digest(),
      createHash("sha256").update(incoming).digest(),
    );
    const result = await transaction((db) => {
      // A local installation-wide attempt limit also prevents header-spoofed PIN guessing.
      const key = "cashier";
      const attempt = db.authAttempts[key] || {
        count: 0,
        until: Date.now() + 300000,
      };
      if (attempt.count >= 10 && attempt.until > Date.now())
        return { error: "RATE_LIMITED", status: 429 };
      if (!authenticated) {
        attempt.count++;
        db.authAttempts[key] = attempt;
        return { error: "INVALID_PIN", status: 401 };
      }
      delete db.authAttempts[key];
      if (typeof body.query !== "string" || body.query.length > 100)
        return { error: "INVALID_INPUT", status: 400 };
      const coupon = findCoupon(db, body.query);
      if (!coupon) return { error: "NOT_FOUND", status: 404 };
      if (body.action === "redeem") return { coupon: redeemCoupon(coupon) };
      if (body.action !== "lookup")
        return { error: "INVALID_INPUT", status: 400 };
      return { coupon: publicCoupon(coupon) };
    });
    return NextResponse.json(result, {
      status: "status" in result ? result.status : 200,
    });
  } catch (e) {
    return apiError(e);
  }
}
