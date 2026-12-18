import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_13_victory_celebration design. */
export default function VictoryScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="victory"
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
        <section className="rounded-3xl bg-dark-teal text-pure-white p-12 border-2 border-gold flex flex-col items-center text-center relative overflow-hidden">
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            viewBox="0 0 900 700"
            fill="none"
          >
            <circle cx="120" cy="110" r="6" fill="#C9A35D"></circle>
            <circle cx="780" cy="140" r="8" fill="#40BEC2"></circle>
            <circle cx="210" cy="560" r="5" fill="#40BEC2"></circle>
            <circle cx="720" cy="540" r="7" fill="#C9A35D"></circle>
            <path
              d="M90 220L110 205L125 225"
              stroke="#C9A35D"
              strokeWidth="2"
            ></path>
            <path
              d="M790 360L815 345L830 370"
              stroke="#40BEC2"
              strokeWidth="2"
            ></path>
            <circle
              cx="450"
              cy="350"
              r="260"
              stroke="#C9A35D"
              strokeWidth="1"
              strokeDasharray="6 10"
            ></circle>
          </svg>
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold text-dark-teal font-label text-label-lg">
              <Icon name="emoji_events" className="text-title-md" />
              <span>{ui.t("أتممت التحدي بنجاح")}</span>
            </span>
            <h1 className="font-display text-display-lg text-pure-white mt-7 text-balance">
              {ui.t("مبروك! ربحت خصم ٢٠٪")}
            </h1>
            <p className="font-body text-title-lg text-ivory mt-3">
              {ui.t("خلي حكايتك مع سارد أحلى")}
            </p>
            <div className="my-10 w-72 h-72 rounded-full bg-deep-teal border-4 border-gold flex flex-col items-center justify-center">
              <span className="font-label text-label-lg text-ivory">
                {ui.t("خصم فوري")}
              </span>
              <span className="font-display text-display-lg text-pure-white tabular-nums leading-none mt-2">
                {ui.t("٢٠٪")}
              </span>
              <span className="font-label text-label-sm text-ivory mt-3">
                {ui.t("سارد للشوكولاتة")}
              </span>
            </div>
            <div className="flex items-center justify-center gap-6">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gold/80">
                <img
                  src="/images/pistachio.png"
                  alt={ui.t("شوكولاتة الفستق")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-turquoise">
                <img
                  src="/images/eb79f2917925.png"
                  alt={ui.t("صندوق سارد الفيروزي")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gold/80">
                <img
                  src="/images/lotus.png"
                  alt={ui.t("شوكولاتة اللوتس")}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pure-white rounded-3xl border border-gold/40 p-7 grid grid-cols-3 gap-6 text-center">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-cocoa">
              {ui.t("الأزواج المتطابقة")}
            </span>
            <span className="font-title text-headline-md text-dark-teal tabular-nums">
              {ui.t("٨ / ٨")}
            </span>
          </div>
          <div className="flex flex-col gap-1 border-x border-ivory-warm">
            <span className="font-label text-label-sm text-cocoa">
              {ui.t("الوقت المتبقي")}
            </span>
            <span className="font-title text-headline-md text-deep-teal tabular-nums">
              {ui.value("timer")}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-cocoa">
              {ui.t("حالة الجائزة")}
            </span>
            <span className="font-title text-headline-md text-dark-teal">
              {ui.t("جاهزة للاستلام")}
            </span>
          </div>
        </section>
        <section className="flex flex-col items-center gap-4 pb-2">
          <button
            type="button"
            className="h-20 w-full rounded-3xl bg-gold text-dark-teal font-label text-headline-md inline-flex items-center justify-center gap-4 active:scale-[0.99] transition-transform duration-tap-feedback"
            data-action="go:claim"
            onClick={() => ui.action("go:claim")}
          >
            <Icon name="redeem" className="text-headline-md" />
            <span>
              {ui.demo ? ui.t("معاينة القسيمة") : ui.t("استلم جائزتك")}
            </span>
          </button>
          <span className="font-body text-body-md text-cocoa">
            {ui.demo
              ? ui.t("نسخة تجريبية • القسيمة غير قابلة للصرف")
              : ui.t("خطوة واحدة سريعة لتفعيل خصمك عند الكاشير")}
          </span>
        </section>
      </main>
    </div>
  );
}
