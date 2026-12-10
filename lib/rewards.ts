import { createHmac, randomBytes } from "node:crypto";
import config from "@/data/config.json";
import type { Store, CouponRecord } from "./store";
import type { CouponView } from "./types";
import { maskPhone, normalizePhone, validName } from "./validation";
export function phoneHash(phone: string, salt: string) {
  return createHmac("sha256", salt).update(phone).digest("hex");
}
export function endOfLocalDay(now: number) {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: config.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  // Find the next local date boundary, including daylight-saving transitions.
  let low = now,
    high = now + 27 * 3600000;
  while (high - low > 1000) {
    const mid = Math.floor((low + high) / 2);
    const d = new Intl.DateTimeFormat("en-CA", {
      timeZone: config.timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(mid);
    if (d === date) low = mid;
    else high = mid;
  }
  return new Date(Math.ceil(high / 1000) * 1000).toISOString();
}
export function publicCoupon(c: CouponRecord): CouponView {
  const { code, maskedPhone, discount, expiresAt, redeemedAt } = c;
  return { code, maskedPhone, discount, expiresAt, redeemedAt };
}
export function claimReward(
  db: Store,
  gameId: string,
  input: { name: unknown; phone: unknown; consent: unknown },
  now = Date.now(),
) {
  const game = db.games[gameId];
  if (!game?.wonAt) throw new Error("WIN_REQUIRED");
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const phone =
    typeof input.phone === "string" ? normalizePhone(input.phone) : null;
  if (!validName(name)) throw new Error("INVALID_NAME");
  if (!phone) throw new Error("INVALID_PHONE");
  const hash = phoneHash(phone, db.hashSalt);
  if (game.couponCode) {
    const existing = db.coupons.find((c) => c.code === game.couponCode);
    if (!existing || existing.phoneHash !== hash)
      throw new Error("ALREADY_CLAIMED");
    return publicCoupon(existing);
  }
  if (
    db.coupons.some(
      (c) => c.campaignId === config.campaignId && c.phoneHash === hash,
    )
  )
    throw new Error("ALREADY_CLAIMED");
  const code = "SARD-20-" + randomBytes(5).toString("hex").toUpperCase();
  const coupon: CouponRecord = {
    code,
    maskedPhone: maskPhone(phone),
    discount: config.discountPercent,
    expiresAt: endOfLocalDay(now),
    redeemedAt: null,
    campaignId: config.campaignId,
    phoneHash: hash,
    name,
    marketingConsent: input.consent === true,
    createdAt: new Date(now).toISOString(),
  };
  db.coupons.push(coupon);
  game.couponCode = code;
  return publicCoupon(coupon);
}
export function findCoupon(db: Store, query: string) {
  const phone = normalizePhone(query);
  return phone
    ? db.coupons.find(
        (c) =>
          c.phoneHash === phoneHash(phone, db.hashSalt) &&
          c.campaignId === config.campaignId,
      )
    : db.coupons.find((c) => c.code === query.trim().toUpperCase());
}
export function redeemCoupon(coupon: CouponRecord, now = Date.now()) {
  if (coupon.redeemedAt) throw new Error("REDEEMED");
  if (new Date(coupon.expiresAt).getTime() <= now) throw new Error("EXPIRED");
  coupon.redeemedAt = new Date(now).toISOString();
  return publicCoupon(coupon);
}
