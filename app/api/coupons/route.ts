import { NextRequest, NextResponse } from "next/server";
import { transaction } from "@/lib/store";
import { claimReward } from "@/lib/rewards";
import { apiError, isSameOrigin, readBody } from "@/lib/http";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  try {
    const body = await readBody(req);
    const coupon = await transaction((db) =>
      claimReward(db, req.cookies.get("sard-game")?.value || "", {
        name: body.name,
        phone: body.phone,
        consent: body.consent,
      }),
    );
    return NextResponse.json(coupon);
  } catch (e) {
    return apiError(e);
  }
}
