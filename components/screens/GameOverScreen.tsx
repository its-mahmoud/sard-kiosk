import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_14_game_over design. */
export default function GameOverScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="game-over"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={ui.t("الرئيسية")}
            className="h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
            data-action="go:home"
            onClick={() => ui.action("go:home")}
          >
            <Icon name="home" className="text-title-md" />
            <span>{ui.t("الرئيسية")}</span>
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
        <div
          className="h-14 p-1.5 rounded-full bg-ivory-warm border border-deep-teal/15 flex items-center gap-1"
          role="group"
          aria-label={ui.t("تبديل اللغة")}
        >
          <button
            type="button"
            className={ui.chipClass(
              "lang:ar",
              "h-full px-5 rounded-full bg-deep-teal text-pure-white font-label text-label-sm",
            )}
            data-action="lang:ar"
            onClick={() => ui.action("lang:ar")}
            aria-pressed={ui.selected("lang:ar")}
          >
            {ui.t("عربي")}
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "lang:en",
              "h-full px-4 rounded-full text-dark-teal font-label text-label-sm",
            )}
            data-action="lang:en"
            onClick={() => ui.action("lang:en")}
            aria-pressed={ui.selected("lang:en")}
          >
            {ui.t("EN")}
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "lang:es",
              "h-full px-4 rounded-full text-dark-teal font-label text-label-sm",
            )}
            data-action="lang:es"
            onClick={() => ui.action("lang:es")}
            aria-pressed={ui.selected("lang:es")}
          >
            {ui.t("ES")}
          </button>
        </div>
      </header>
      <main className="flex-1 px-12 py-10 flex flex-col justify-between gap-8">
        <section className="bg-pure-white rounded-3xl border border-gold/40 p-12 flex flex-col items-center text-center gap-6">
          <div className="w-28 h-28 rounded-full bg-turquoise-soft border-2 border-turquoise flex items-center justify-center text-deep-teal">
            <Icon name="hourglass_bottom" className="text-display-lg" />
          </div>
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-ivory-warm text-cocoa font-label text-label-sm mb-4">
              {ui.t("انتهى الوقت")}
            </span>
            <h1 className="font-display text-display-lg text-dark-teal text-balance">
              {ui.t("كانت قريبة!")}
            </h1>
            <p className="font-body text-title-lg text-cocoa mt-3">
              {ui.t("جرّب حظك مرة ثانية — خصم ٢٠٪ بانتظارك.")}
            </p>
          </div>
          <div className="w-full max-w-[680px] rounded-3xl bg-ivory p-7 border border-deep-teal/15 flex flex-col gap-4 mt-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-deep-teal">
                {ui.t("تقدمك في هذه الجولة")}
              </span>
              <span className="font-title text-title-lg text-dark-teal tabular-nums">
                {ui.value("pairs")}
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-pure-white border border-deep-teal/15 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-turquoise"></div>
            </div>
            <p className="font-body text-body-md text-cocoa">
              {ui.value("remaining-pairs")}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-5 w-full pt-4">
            <div className="h-44 rounded-2xl overflow-hidden border border-gold/30">
              <img
                src="/images/pistachio.png"
                alt={ui.t("فستق وكنافة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-44 rounded-2xl overflow-hidden border border-turquoise/40">
              <img
                src="/images/6571300a91c5.png"
                alt={ui.t("طبقات سارد")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-44 rounded-2xl overflow-hidden border border-gold/30">
              <img
                src="/images/lotus-alternate.png"
                alt={ui.t("لوتس")}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        <section className="flex flex-col gap-4 pb-2">
          <button
            type="button"
            className="h-20 w-full rounded-3xl bg-deep-teal text-pure-white font-label text-headline-md inline-flex items-center justify-center gap-4 active:scale-[0.99] transition-transform duration-tap-feedback"
            data-action="start-game"
            onClick={() => ui.action("start-game")}
            disabled={ui.disabled("start-game")}
          >
            <Icon name="refresh" className="text-headline-md" />
            <span>{ui.t("جرّب حظك مرة ثانية")}</span>
          </button>
          <button
            type="button"
            className="h-16 w-full rounded-3xl bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-title-md inline-flex items-center justify-center gap-3 active:scale-[0.99] transition-transform duration-tap-feedback"
            data-action="go:home"
            onClick={() => ui.action("go:home")}
          >
            <Icon name="home" className="text-title-lg" />
            <span>{ui.t("العودة إلى الرئيسية")}</span>
          </button>
        </section>
      </main>
    </div>
  );
}
