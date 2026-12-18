import "./local-env";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import {
  POST as gamePost,
  GET as gameGet,
  DELETE as gameDelete,
} from "../app/api/game/route";
import { POST as couponPost } from "../app/api/coupons/route";
import { POST as cashierPost } from "../app/api/cashier/route";
import { transaction } from "../lib/store";
import { flip } from "../lib/game";
function req(
  route: string,
  method: string,
  body?: object,
  cookie?: string,
  origin = "http://localhost",
) {
  return new NextRequest("http://localhost" + route, {
    method,
    headers: {
      "Content-Type": "application/json",
      origin,
      ...(cookie ? { cookie } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}
test("HTTP reward lifecycle: win required, durable claim, protected cashier, one redemption, clear session", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "sard-http-"));
  process.env.SARD_DATA_DIR = dir;
  process.env.SARD_CASHIER_PIN = "test-only-719328";
  try {
    assert.equal(
      (
        await gamePost(
          req(
            "/api/game",
            "POST",
            { action: "start" },
            undefined,
            "https://unrelated.example",
          ),
        )
      ).status,
      403,
    );
    const start = await gamePost(req("/api/game", "POST", { action: "start" }));
    assert.equal(start.status, 200);
    const view = await start.json();
    assert.ok(!("deck" in view));
    assert.deepEqual(view.visible, {});
    const setCookie = start.headers.get("set-cookie")!;
    assert.ok(setCookie.includes("HttpOnly"));
    const cookie = setCookie.split(";")[0];
    const input = {
      name: "Test Customer",
      phone: "0590000000",
      consent: false,
    };
    assert.equal(
      (await couponPost(req("/api/coupons", "POST", input, cookie))).status,
      400,
    );
    const turned = await gamePost(
      req("/api/game", "POST", { action: "flip", index: 0 }, cookie),
    );
    assert.equal(Object.keys((await turned.json()).visible).length, 1);
    // Seed a won fixture via the same domain reducer (never a production bypass endpoint).
    await transaction((db) => {
      const g = db.games[view.id];
      g.open = [];
      for (const face of new Set(g.deck)) {
        const pair = g.deck
          .map((x, i) => (x === face ? i : -1))
          .filter((i) => i >= 0);
        flip(g, pair[0]);
        flip(g, pair[1]);
      }
    });
    const status = await gameGet(req("/api/game", "GET", undefined, cookie));
    assert.equal((await status.json()).status, "won");
    const issued = await couponPost(req("/api/coupons", "POST", input, cookie));
    assert.equal(issued.status, 200);
    const coupon = await issued.json();
    assert.match(coupon.code, /^SARD-20-/);
    assert.ok(!("phoneHash" in coupon));
    const again = await couponPost(req("/api/coupons", "POST", input, cookie));
    assert.equal((await again.json()).code, coupon.code);
    assert.equal(
      (
        await cashierPost(
          req("/api/cashier", "POST", {
            pin: "wrong",
            query: coupon.code,
            action: "lookup",
          }),
        )
      ).status,
      401,
    );
    const found = await cashierPost(
      req("/api/cashier", "POST", {
        pin: process.env.SARD_CASHIER_PIN,
        query: "+970590000000",
        action: "lookup",
      }),
    );
    assert.equal(found.status, 200);
    assert.equal((await found.json()).coupon.code, coupon.code);
    const redeemed = await cashierPost(
      req("/api/cashier", "POST", {
        pin: process.env.SARD_CASHIER_PIN,
        query: coupon.code,
        action: "redeem",
      }),
    );
    assert.equal(redeemed.status, 200);
    assert.ok((await redeemed.json()).coupon.redeemedAt);
    const repeat = await cashierPost(
      req("/api/cashier", "POST", {
        pin: process.env.SARD_CASHIER_PIN,
        query: coupon.code,
        action: "redeem",
      }),
    );
    assert.equal(repeat.status, 400);
    assert.equal((await repeat.json()).error, "REDEEMED");
    assert.equal(
      (await gameDelete(req("/api/game", "DELETE", undefined, cookie))).status,
      200,
    );
    assert.equal(
      (await gameGet(req("/api/game", "GET", undefined, cookie))).status,
      404,
    );
    assert.equal(await transaction((db) => db.coupons.length), 1);
    delete process.env.SARD_CASHIER_PIN;
    assert.equal(
      (
        await cashierPost(
          req("/api/cashier", "POST", { query: coupon.code, action: "lookup" }),
        )
      ).status,
      503,
    );
  } finally {
    delete process.env.SARD_DATA_DIR;
    delete process.env.SARD_CASHIER_PIN;
    await rm(dir, { recursive: true, force: true });
  }
});
