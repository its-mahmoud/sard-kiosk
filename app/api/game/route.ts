import { NextRequest, NextResponse } from "next/server";
import { transaction } from "@/lib/store";
import { flip, gameView, newGame } from "@/lib/game";
import { apiError, isSameOrigin, readBody } from "@/lib/http";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
  try {
    const result = await transaction((db) => {
      const game = db.games[req.cookies.get("sard-game")?.value || ""];
      return game ? gameView(game) : null;
    });
    return NextResponse.json(result ?? { error: "NO_GAME" }, {
      status: result ? 200 : 404,
    });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req))
    return NextResponse.json({ error: "ORIGIN" }, { status: 403 });
  try {
    const body = await readBody(req);
    if (body.action === "start") {
      const view = await transaction((db) => {
        const prior = req.cookies.get("sard-game")?.value;
        if (prior) delete db.games[prior];
        const game = newGame();
        db.games[game.id] = game;
        return gameView(game);
      });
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
      const view = await transaction((db) => {
        const game = db.games[req.cookies.get("sard-game")?.value || ""];
        if (!game) throw new Error("WIN_REQUIRED");
        return flip(game, body.index);
      });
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
  try {
    await transaction((db) => {
      delete db.games[req.cookies.get("sard-game")?.value || ""];
    });
    const response = NextResponse.json({ ok: true });
    response.cookies.delete("sard-game");
    return response;
  } catch (e) {
    return apiError(e);
  }
}
