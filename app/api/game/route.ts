import { NextRequest, NextResponse } from "next/server";
import { transaction } from "@/lib/store";
import { flip, gameView, newGame } from "@/lib/game";
import { apiError, gameIdFromCookie, isSameOrigin, readBody } from "@/lib/http";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
  const gameId = gameIdFromCookie(req.cookies.get("sard-game")?.value);
  try {
    const result =
      gameId &&
      (await transaction(
        (db) => {
          const game = db.games[gameId];
          return game ? gameView(game) : null;
        },
        { gameId },
      ));
    return NextResponse.json(result || { error: "NO_GAME" }, {
      status: result ? 200 : 404,
    });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  const gameId = gameIdFromCookie(req.cookies.get("sard-game")?.value);
  try {
    const body = await readBody(req);
    if (body.action === "start") {
      const game = newGame();
      if (gameId)
        await transaction(
          (db) => {
            delete db.games[gameId];
          },
          { gameId },
        );
      const view = await transaction(
        (db) => {
          db.games[game.id] = game;
          return gameView(game);
        },
        { gameId: game.id },
      );
      const response = NextResponse.json(view);
      response.cookies.set("sard-game", view.id, {
        httpOnly: true,
        sameSite: "strict",
        secure: req.nextUrl.protocol === "https:",
        maxAge: 1800,
        path: "/",
      });
      return response;
    }
    if (body.action === "flip") {
      if (!gameId) throw new Error("WIN_REQUIRED");
      const view = await transaction(
        (db) => {
          const game = db.games[gameId];
          if (!game) throw new Error("WIN_REQUIRED");
          return flip(game, body.index);
        },
        { gameId },
      );
      return NextResponse.json(view);
    }
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  } catch (e) {
    return apiError(e);
  }
}
export async function DELETE(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  const gameId = gameIdFromCookie(req.cookies.get("sard-game")?.value);
  try {
    if (gameId)
      await transaction(
        (db) => {
          delete db.games[gameId];
        },
        { gameId },
      );
    const response = NextResponse.json({ ok: true });
    response.cookies.delete("sard-game");
    return response;
  } catch (e) {
    return apiError(e);
  }
}
