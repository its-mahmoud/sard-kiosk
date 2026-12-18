import { mkdir, readFile, writeFile, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { storageConfig } from "./storage-config";
import { redisTransaction, type Scope } from "./redis-store";
import type { GameSession } from "./game";
import type { CouponView } from "./types";
export type CouponRecord = CouponView & {
  campaignId: string;
  phoneHash: string;
  name: string;
  marketingConsent: boolean;
  createdAt: string;
};
export type Store = {
  schemaVersion: 1;
  games: Record<string, GameSession>;
  coupons: CouponRecord[];
  hashSalt: string;
  authAttempts: Record<string, { count: number; until: number }>;
};
/** Operations must be safe to retry if another request commits first. */
export async function transaction<T>(
  operation: (store: Store) => T | Promise<T>,
  scope: Scope = { rewards: true },
): Promise<T> {
  const config = storageConfig();
  if (config.mode === "redis")
    return redisTransaction(config, scope, operation);
  if (config.mode !== "local") throw new Error("STORE_NOT_CONFIGURED");
  const dir = process.env.SARD_DATA_DIR || path.join(process.cwd(), "runtime");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const lock = path.join(dir, ".lock");
  let acquired = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      await mkdir(lock);
      acquired = true;
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      try {
        if (Date.now() - (await stat(lock)).mtimeMs > 30000)
          await rm(lock, { recursive: true, force: true });
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
      }
      await new Promise((r) => setTimeout(r, 30));
    }
  }
  if (!acquired) throw new Error("STORE_BUSY");
  const file = path.join(dir, "sard.json");
  const temp = path.join(dir, randomUUID() + ".tmp");
  try {
    let db: Store;
    try {
      db = JSON.parse(await readFile(file, "utf8"));
      if (db.schemaVersion !== 1 || !Array.isArray(db.coupons))
        throw new Error("INVALID_STORE");
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
      db = {
        schemaVersion: 1,
        games: {},
        coupons: [],
        hashSalt: randomUUID(),
        authAttempts: {},
      };
    }
    const cutoff = Date.now() - 30 * 60 * 1000;
    for (const [id, game] of Object.entries(db.games))
      if (game.createdAt < cutoff) delete db.games[id];
    for (const [id, a] of Object.entries(db.authAttempts))
      if (a.until < Date.now()) delete db.authAttempts[id];
    const result = await operation(db);
    await writeFile(temp, JSON.stringify(db, null, 2), { mode: 0o600 });
    await rename(temp, file);
    return result;
  } finally {
    await rm(temp, { force: true });
    await rm(lock, { recursive: true, force: true });
  }
}
