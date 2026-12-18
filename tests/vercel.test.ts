import "./local-env";
import { test } from "node:test";
import assert from "node:assert/strict";
import { storageConfig } from "../lib/storage-config";
import { redisTransaction } from "../lib/redis-store";
import { transaction } from "../lib/store";
import { createGame, flip, gameView } from "../lib/game-rules";
import { newGame } from "../lib/game";

test("Vercel never falls back to project disk or grants a live prize in demo", async () => {
  assert.equal(storageConfig({}).mode, "local");
  assert.equal(storageConfig({ VERCEL_ENV: "preview" }).mode, "demo");
  assert.equal(
    storageConfig({ VERCEL: "1", KV_REST_API_URL: "https://example.org" }).mode,
    "misconfigured",
  );
  const kv = {
    KV_REST_API_URL: "https://example.org",
    KV_REST_API_TOKEN: "test",
  };
  assert.equal(storageConfig(kv).mode, "redis");
  assert.equal(storageConfig({ ...kv, SARD_DEMO: "1" }).mode, "demo");
  process.env.VERCEL = "1";
  try {
    await assert.rejects(
      transaction(() => assert.fail("unexpected live access")),
      /STORE_NOT_CONFIGURED/,
    );
  } finally {
    delete process.env.VERCEL;
  }
});

test("a preview has the same clock, match rules and isolated views", () => {
  const game = createGame("preview", (limit) => limit - 1, 1000);
  const firstView = gameView(game, 1000);
  for (let i = 0; i < 8; i++) {
    flip(game, i, 1100);
    flip(game, i + 8, 1200);
  }
  assert.deepEqual(firstView.matched, []);
  assert.equal(gameView(game, 1200).status, "won");
  assert.equal(
    gameView(
      createGame("next", () => 0, 1000),
      46000,
    ).status,
    "lost",
  );
});

test("Redis retries a concurrent flip against the latest round without touching rewards", async (t) => {
  const game = newGame();
  const config = { url: "https://redis.example.org", token: "test" };
  let stored = JSON.stringify(game);
  let writes = 0;
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, init: RequestInit) => {
      const args = JSON.parse(String(init.body));
      if (args[0] === "MGET") {
        assert.deepEqual(args, ["MGET", "{sard}:game:" + game.id]);
        return Response.json({ result: [stored] });
      }
      assert.equal(args[0], "EVAL");
      assert.equal(args[2], 1);
      if (++writes === 1) {
        flip(game, 0);
        stored = JSON.stringify(game);
        return Response.json({ result: 0 });
      }
      assert.equal(args[4], stored);
      stored = args[5];
      return Response.json({ result: 1 });
    },
  );
  const view = await redisTransaction(config, { gameId: game.id }, (db) =>
    flip(db.games[game.id], 1),
  );
  assert.equal(writes, 2);
  assert.equal(view.moves, 1);
  assert.equal(JSON.parse(stored).moves, 1);
});
