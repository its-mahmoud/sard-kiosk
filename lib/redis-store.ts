import type { Store } from "./store";
import { randomUUID } from "node:crypto";

type Credentials = { url: string; token: string };
export type Scope = { gameId?: string; rewards?: boolean };

async function command(config: Credentials, args: (string | number)[]) {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + config.token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error("STORE_UNAVAILABLE");
  const data = await res.json();
  if (data.error || !("result" in data)) throw new Error("STORE_UNAVAILABLE");
  return data.result;
}

// Commit only if all snapshots still match. A claim changes the game and
// the coupon ledger together. Ordinary flips never load the coupon ledger.
const commit = `
  for i, key in ipairs(KEYS) do
    if (redis.call('GET', key) or '') ~= ARGV[i] then return 0 end
  end
  for i, key in ipairs(KEYS) do
    local value = ARGV[#KEYS+i]
    if value == '' then redis.call('DEL', key)
    elseif key == '{sard}:rewards:v1' then redis.call('SET', key, value)
    else redis.call('SET', key, value, 'EX', 1800) end
  end
  return 1
`;

export async function redisTransaction<T>(
  config: Credentials,
  scope: Scope,
  operation: (db: Store) => T | Promise<T>,
): Promise<T> {
  const { gameId, rewards } = scope;
  const keys: string[] = [];
  if (rewards) keys.push("{sard}:rewards:v1");
  if (gameId) keys.push("{sard}:game:" + gameId);
  if (!keys.length) throw new Error("NO_GAME");

  for (let attempt = 0; attempt < 8; attempt++) {
    const values = await command(config, ["MGET", ...keys]);
    if (
      !Array.isArray(values) ||
      values.length !== keys.length ||
      values.some((v) => v !== null && (typeof v !== "string" || !v))
    )
      throw new Error("INVALID_STORE");
    const db: Store =
      rewards && values[0]
        ? JSON.parse(values[0])
        : {
            schemaVersion: 1,
            games: {},
            coupons: [],
            hashSalt: randomUUID(),
            authAttempts: {},
          };
    if (
      db.schemaVersion !== 1 ||
      !Array.isArray(db.coupons) ||
      !db.hashSalt ||
      !db.authAttempts
    )
      throw new Error("INVALID_STORE");
    db.games = {};
    const savedGame = gameId && values.at(-1);
    if (gameId && savedGame) {
      const game = JSON.parse(savedGame);
      if (game.id !== gameId) throw new Error("INVALID_STORE");
      if (game.createdAt > Date.now() - 1800000) db.games[gameId] = game;
    }
    const result = await operation(db);
    const updated: string[] = [];
    if (rewards) updated.push(JSON.stringify({ ...db, games: {} }));
    if (gameId)
      updated.push(db.games[gameId] ? JSON.stringify(db.games[gameId]) : "");
    const before = values.map((v) => v ?? "");
    if (updated.every((value, i) => value === before[i])) return result;
    const applied = await command(config, [
      "EVAL",
      commit,
      keys.length,
      ...keys,
      ...before,
      ...updated,
    ]);
    if (applied === 1) return result;
    if (applied !== 0) throw new Error("STORE_UNAVAILABLE");
  }
  throw new Error("STORE_BUSY");
}
