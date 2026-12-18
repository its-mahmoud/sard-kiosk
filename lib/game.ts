import { randomInt, randomUUID } from "node:crypto";
import { createGame } from "./game-rules";
export { flip, gameView, type GameSession } from "./game-rules";

export function newGame(now = Date.now()) {
  return createGame(randomUUID(), randomInt, now);
}
