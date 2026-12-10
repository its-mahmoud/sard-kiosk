import { randomInt, randomUUID } from "node:crypto";
import config from "@/data/config.json";
import type { GameView } from "./types";
export type GameSession = {
  id: string;
  deck: string[];
  createdAt: number;
  deadline: number;
  matched: number[];
  open: number[];
  unlockAt: number;
  moves: number;
  wonAt: number | null;
  couponCode?: string;
};
const faces = [
  "pistachio",
  "layers",
  "lotus",
  "coconut",
  "hazelnut",
  "box",
  "oreo",
  "nuts",
];
export function newGame(now = Date.now()): GameSession {
  const deck = [...faces, ...faces];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return {
    id: randomUUID(),
    deck,
    createdAt: now,
    deadline: now + config.gameSeconds * 1000,
    matched: [],
    open: [],
    unlockAt: 0,
    moves: 0,
    wonAt: null,
  };
}
export function gameView(game: GameSession, now = Date.now()): GameView {
  const open = game.unlockAt && now >= game.unlockAt ? [] : game.open;
  const visible: Record<number, string> = {};
  for (const i of [...game.matched, ...open]) visible[i] = game.deck[i];
  return {
    id: game.id,
    deadline: game.deadline,
    remainingMs: Math.max(0, game.deadline - (game.wonAt ?? now)),
    status:
      game.wonAt !== null ? "won" : now >= game.deadline ? "lost" : "playing",
    matched: game.matched,
    visible,
    moves: game.moves,
    unlockAt: game.unlockAt,
  };
}
export function flip(game: GameSession, index: number, now = Date.now()) {
  if (!Number.isInteger(index) || index < 0 || index >= 16)
    throw new Error("INVALID_CARD");
  if (game.wonAt !== null || now >= game.deadline) return gameView(game, now);
  if (game.unlockAt > now) return gameView(game, now);
  if (game.unlockAt) {
    game.open = [];
    game.unlockAt = 0;
  }
  if (game.matched.includes(index) || game.open.includes(index))
    return gameView(game, now);
  game.open.push(index);
  if (game.open.length === 2) {
    game.moves++;
    if (game.deck[game.open[0]] === game.deck[game.open[1]]) {
      game.matched.push(...game.open);
      game.open = [];
      if (game.matched.length === 16) game.wonAt = now;
    } else game.unlockAt = now + 850;
  }
  return gameView(game, now);
}
