import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_12_sard_match design. */
export default function GameScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="game"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={ui.t("خروج من اللعبة")}
            className="h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg flex items-center gap-2 active:scale-95 transition-transform duration-tap-feedback"
            data-action="exit-game"
            onClick={() => ui.action("exit-game")}
          >
            <Icon name="close" className="text-title-md" />
            <span>{ui.t("خروج")}</span>
          </button>
          <button
            type="button"
            className="h-14 px-6 rounded-full bg-ivory-warm text-dark-teal font-label text-label-lg flex items-center gap-2 active:scale-95 transition-transform duration-tap-feedback"
            data-action="restart-game"
            onClick={() => ui.action("restart-game")}
          >
            <Icon name="refresh" className="text-title-md" />
            <span>{ui.t("إعادة اللعب")}</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pure-white border border-gold/40 flex items-center justify-center p-2">
            <img
              src="/images/c2bbff40b451.png"
              alt={ui.t("شعار سارد")}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-headline text-title-lg text-dark-teal">
            {ui.t("SARD Match")}
          </span>
        </div>
        <div className="h-14 px-5 rounded-full bg-dark-teal text-pure-white flex items-center gap-2.5 border border-gold/60">
          <Icon name="emoji_events" className="text-gold text-title-md" />
          <span className="font-label text-label-sm text-ivory">
            {ui.t("الجائزة:")}
          </span>
          <span className="font-title text-title-md text-gold tabular-nums">
            {ui.t("خصم ٢٠٪")}
          </span>
        </div>
      </header>
      <main className="flex-1 px-12 py-8 flex flex-col justify-between gap-7">
        <section className="bg-pure-white rounded-3xl p-6 border border-gold/40 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-turquoise-soft text-deep-teal flex items-center justify-center shrink-0">
              <Icon name="timer" className="text-title-lg" />
            </div>
            <div>
              <span className="font-label text-label-sm text-cocoa">
                {ui.t("الوقت المتبقي")}
              </span>
              <p
                id="timer-display"
                className="font-title text-headline-md text-dark-teal tabular-nums leading-none mt-1"
              >
                {ui.value("timer")}
              </p>
            </div>
          </div>
          <div className="col-span-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gold-soft text-cocoa flex items-center justify-center shrink-0">
              <Icon name="style" className="text-title-lg" />
            </div>
            <div>
              <span className="font-label text-label-sm text-cocoa">
                {ui.t("الأزواج المتطابقة")}
              </span>
              <p
                id="pairs-display"
                className="font-title text-headline-md text-dark-teal tabular-nums leading-none mt-1"
              >
                {ui.value("pairs")}
              </p>
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-deep-teal">
                {ui.t("تقدم اللعبة")}
              </span>
              <span
                id="progress-pct"
                className="font-label text-label-sm text-dark-teal tabular-nums"
              >
                {ui.value("progress")}
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-ivory-warm overflow-hidden">
              <div
                id="progress-bar"
                className="h-full w-1/4 rounded-full bg-deep-teal"
                style={{ width: ui.value("progress") as string }}
              ></div>
            </div>
          </div>
        </section>
        {ui.slot("game-board")}
        <footer className="bg-pure-white rounded-3xl px-8 py-5 border border-deep-teal/15 flex items-center justify-between">
          <div className="flex items-center gap-3 text-deep-teal font-label text-label-lg">
            <Icon name="touch_app" className="text-title-lg" />
            <span>{ui.t("المس بطاقتين متطابقتين من شوكولاتة سارد")}</span>
          </div>
          <span className="font-body text-body-md text-cocoa">
            {ui.t("أكمل ٨ أزواج لربح خصم ٢٠٪")}
          </span>
        </footer>
      </main>
    </div>
  );
}
