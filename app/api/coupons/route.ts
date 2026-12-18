import { NextRequest, NextResponse } from "next/server";
import { transaction } from "@/lib/store";
import { claimReward } from "@/lib/rewards";
import { apiError, gameIdFromCookie, isSameOrigin, readBody } from "@/lib/http";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  try {
    const body = await readBody(req);
    const gameId = gameIdFromCookie(req.cookies.get("sard-game")?.value);
    if (!gameId) throw new Error("WIN_REQUIRED");
    const coupon = await transaction(
      (db) =>
        claimReward(db, gameId, {
          name: body.name,
          phone: body.phone,
          consent: body.consent,
        }),
      { gameId, rewards: true },
    );
    return NextResponse.json(coupon);
  } catch (e) {
    return apiError(e);
  }
}
