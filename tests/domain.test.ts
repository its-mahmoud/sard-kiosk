import "./local-env";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { newGame, flip, gameView } from "../lib/game";
import {
  claimReward,
  findCoupon,
  redeemCoupon,
  endOfLocalDay,
} from "../lib/rewards";
import { normalizePhone, validName } from "../lib/validation";
import { recommend, products } from "../lib/catalog";
import { transaction, type Store } from "../lib/store";
const now = Date.UTC(2026, 11, 10, 10);
function store(): Store {
  return {
    schemaVersion: 1,
    games: {},
    coupons: [],
    hashSalt: "test-only-salt",
    authAttempts: {},
  };
}
function win(db: Store) {
  const g = newGame(now);
  db.games[g.id] = g;
  for (const face of new Set(g.deck)) {
    const indices = g.deck
      .map((x, i) => (x === face ? i : -1))
      .filter((i) => i >= 0);
    flip(g, indices[0], now + 1000);
    flip(g, indices[1], now + 2000);
  }
  return g;
}
test("game starts with 16 hidden shuffled cards and exactly eight pairs", () => {
  const g = newGame(now);
  assert.equal(g.deck.length, 16);
  for (const f of new Set(g.deck))
    assert.equal(g.deck.filter((x) => x === f).length, 2);
  const view = gameView(g, now);
  assert.deepEqual(view.visible, {});
  assert.equal(view.remainingMs, 45000);
  assert.ok(!("deck" in view));
});
test("same card cannot self-match and mismatch locks out a third flip", () => {
  const g = newGame(now);
  flip(g, 0, now + 1);
  flip(g, 0, now + 2);
  assert.equal(g.matched.length, 0);
  assert.equal(g.open.length, 1);
  const second = g.deck.findIndex((x) => x !== g.deck[0]);
  flip(g, second, now + 3);
  const third = [...g.deck.keys()].find((i) => i !== 0 && i !== second)!;
  flip(g, third, now + 100);
  assert.deepEqual(g.open, [0, second]);
  assert.equal(Object.keys(gameView(g, now + 900).visible).length, 0);
  flip(g, third, now + 901);
  assert.deepEqual(g.open, [third]);
});
test("timer boundary is authoritative and a completed game freezes remaining time", () => {
  const g = newGame(now);
  assert.equal(flip(g, 0, now + 45000).status, "lost");
  assert.equal(g.open.length, 0);
  const db = store();
  const won = win(db);
  assert.equal(gameView(won, now + 100000).status, "won");
  assert.equal(gameView(won, now + 100000).remainingMs, 43000);
  assert.equal(won.matched.length, 16);
});
test("invalid card indices are rejected", () => {
  for (const i of [-1, 16, 1.5, NaN])
    assert.throws(() => flip(newGame(now), i, now), /INVALID_CARD/);
});
test("phone variants normalize identically and malformed inputs fail", () => {
  for (const p of [
    "0590000000",
    "+970590000000",
    "00970590000000",
    "+972590000000",
    "٠٥٩٠٠٠٠٠٠٠",
  ])
    assert.equal(normalizePhone(p), "0590000000");
  for (const p of ["059", "05900000000", "abc", "+97059000"])
    assert.equal(normalizePhone(p), null);
  assert.ok(validName("مستخدم اختبار"));
  assert.ok(!validName("<script>"));
});
test("reward requires a win; claim is idempotent and canonical phone dedupes", () => {
  const db = store();
  assert.throws(
    () =>
      claimReward(
        db,
        "missing",
        { name: "Test User", phone: "0590000000", consent: false },
        now,
      ),
    /WIN_REQUIRED/,
  );
  const g = win(db);
  const input = { name: "Test User", phone: "0590000000", consent: false };
  const first = claimReward(db, g.id, input, now + 3000);
  assert.equal(claimReward(db, g.id, input, now + 4000).code, first.code);
  assert.equal(db.coupons.length, 1);
  const another = win(db);
  assert.throws(
    () =>
      claimReward(
        db,
        another.id,
        { ...input, phone: "+970590000000" },
        now + 4000,
      ),
    /ALREADY_CLAIMED/,
  );
  assert.ok(!JSON.stringify(db.coupons).includes("0590000000"));
  assert.equal(findCoupon(db, "+972590000000")?.code, first.code);
});
test("coupon can be redeemed once, and expiry is enforced", () => {
  const db = store();
  const g = win(db);
  claimReward(
    db,
    g.id,
    { name: "Test User", phone: "0590000000", consent: true },
    now + 3000,
  );
  const coupon = db.coupons[0];
  redeemCoupon(coupon, now + 4000);
  assert.throws(() => redeemCoupon(coupon, now + 5000), /REDEEMED/);
  coupon.redeemedAt = null;
  assert.throws(
    () => redeemCoupon(coupon, new Date(coupon.expiresAt).getTime() + 1),
    /EXPIRED/,
  );
});
test("expiry follows Jerusalem local midnight including DST periods", () => {
  for (const timestamp of [
    now,
    Date.UTC(2026, 2, 26, 12),
    Date.UTC(2026, 9, 24, 12),
  ]) {
    const expiry = new Date(endOfLocalDay(timestamp)).getTime();
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jerusalem",
      dateStyle: "short",
    });
    assert.notEqual(fmt.format(expiry), fmt.format(timestamp));
    assert.equal(fmt.format(expiry - 2000), fmt.format(timestamp));
  }
});
test("recommendations change with preferences and every category is populated", () => {
  assert.equal(
    recommend({ types: ["white"], flavors: ["coconut"], occasion: "self" })[0]
      .product.id,
    "coconut",
  );
  assert.equal(
    recommend({ types: ["milk"], flavors: ["lotus"], occasion: "self" })[0]
      .product.id,
    "lotus",
  );
  for (const c of ["filled", "bars", "gifts", "dates", "seasonal"])
    assert.ok(products.some((p) => p.category === c));
});
test("atomic file writes serialize concurrent updates and survive reopening", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "sard-test-"));
  const previous = process.env.SARD_DATA_DIR;
  process.env.SARD_DATA_DIR = dir;
  try {
    await Promise.all(
      Array.from({ length: 10 }, (_, i) =>
        transaction((db) => {
          db.authAttempts["test-" + i] = {
            count: 1,
            until: Date.now() + 60000,
          };
        }),
      ),
    );
    const count = await transaction(
      (db) => Object.keys(db.authAttempts).length,
    );
    assert.equal(count, 10);
    const data = JSON.parse(
      await readFile(path.join(dir, "sard.json"), "utf8"),
    );
    assert.equal(data.schemaVersion, 1);
    await writeFile(path.join(dir, "sard.json"), "corrupt");
    await assert.rejects(transaction(() => null));
    assert.equal(
      await readFile(path.join(dir, "sard.json"), "utf8"),
      "corrupt",
    );
  } finally {
    if (previous === undefined) delete process.env.SARD_DATA_DIR;
    else process.env.SARD_DATA_DIR = previous;
    await rm(dir, { recursive: true, force: true });
  }
});
