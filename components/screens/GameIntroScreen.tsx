import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_11_sard_match_intro design. */
export default function GameIntroScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="game-intro"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={ui.t("رجوع")}
            className="h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
            data-action="back"
            onClick={() => ui.action("back")}
          >
            <Icon name="arrow_forward" className="text-title-md" />
            <span>{ui.t("رجوع")}</span>
          </button>
          <button
            type="button"
            aria-label={ui.t("الرئيسية")}
            className="w-14 h-14 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback"
            data-action="go:home"
            onClick={() => ui.action("go:home")}
          >
            <Icon name="home" className="text-title-lg" />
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
      <main className="flex-1 px-12 py-8 flex flex-col justify-between gap-8">
        <section className="rounded-3xl bg-dark-teal text-pure-white p-11 border-2 border-gold/70 grid grid-cols-12 gap-8 items-center">
          <div className="col-span-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                {ui.t("تحدي سارد التفاعلي")}
              </span>
              <span className="font-label text-label-lg text-turquoise">
                {ui.t("SARD Match")}
              </span>
            </div>
            <h1 className="font-display text-display-lg text-pure-white text-balance">
              {ui.t("طابق الشوكولاتة واربح!")}
            </h1>
            <p className="font-body text-title-lg text-ivory text-pretty">
              {ui.t(
                "اختبر ذاكرتك مع قطع شوكولاتة سارد الفاخرة واحصل على خصم فوري عند إكمال جميع المطابقات قبل انتهاء الوقت.",
              )}
            </p>
          </div>
          <div className="col-span-4 rounded-3xl bg-gold text-dark-teal p-8 flex flex-col items-center justify-center text-center">
            <span className="font-label text-label-lg">
              {ui.t("جائزتك الفورية")}
            </span>
            <span className="font-display text-display-lg tabular-nums leading-none mt-2">
              {ui.t("٢٠٪")}
            </span>
            <span className="font-title text-title-md mt-2">
              {ui.demo ? ui.t("قسيمة تجريبية") : ui.t("خصم عند الكاشير")}
            </span>
          </div>
        </section>
        <section className="grid grid-cols-3 gap-6">
          <div className="bg-pure-white rounded-3xl border border-gold/40 p-7 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-full bg-deep-teal text-pure-white font-title text-title-md flex items-center justify-center">
                {ui.t("١")}
              </span>
              <Icon
                name="touch_app"
                className="text-headline-md text-deep-teal"
              />
            </div>
            <h2 className="font-title text-title-lg text-dark-teal">
              {ui.t("اقلب البطاقات.")}
            </h2>
            <p className="font-body text-body-md text-cocoa">
              {ui.t("المس أي بطاقة للكشف عن قطعة شوكولاتة سارد المخفية خلفها.")}
            </p>
          </div>
          <div className="bg-pure-white rounded-3xl border border-turquoise/50 p-7 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-full bg-deep-teal text-pure-white font-title text-title-md flex items-center justify-center">
                {ui.t("٢")}
              </span>
              <Icon name="style" className="text-headline-md text-deep-teal" />
            </div>
            <h2 className="font-title text-title-lg text-dark-teal">
              {ui.t("اعثر على قطع الشوكولاتة المتطابقة.")}
            </h2>
            <p className="font-body text-body-md text-cocoa">
              {ui.t("تذكّر مواقع النكهات وطابق كل قطعتين متشابهتين.")}
            </p>
          </div>
          <div className="bg-pure-white rounded-3xl border border-gold/40 p-7 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-full bg-gold text-dark-teal font-title text-title-md flex items-center justify-center">
                {ui.t("٣")}
              </span>
              <Icon
                name="emoji_events"
                className="text-headline-md text-cocoa"
              />
            </div>
            <h2 className="font-title text-title-lg text-dark-teal">
              {ui.t("أكمل جميع المطابقات واربح خصمك.")}
            </h2>
            <p className="font-body text-body-md text-cocoa">
              {ui.t(
                "أنهِ الأزواج الثمانية خلال ٤٥ ثانية واستلم قسيمة الخصم فوراً.",
              )}
            </p>
          </div>
        </section>
        <section className="bg-pure-white rounded-3xl border border-deep-teal/15 p-9 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-headline-md text-dark-teal">
              {ui.t("معاينة بطاقات سارد")}
            </h3>
            <span className="font-label text-label-sm text-deep-teal">
              {ui.t("١٦ بطاقة • ٨ أزواج متطابقة")}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-5">
            <div className="aspect-square rounded-3xl bg-deep-teal border-2 border-gold/70 flex flex-col items-center justify-center p-5">
              <img
                src="/images/c2bbff40b451.png"
                alt={ui.t("ظهر بطاقة سارد")}
                className="w-20 h-20 object-contain brightness-0 invert"
              />
              <span className="font-label text-label-sm text-ivory mt-3">
                {ui.t("SARD")}
              </span>
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden border-4 border-turquoise relative">
              <img
                src="/images/pistachio.png"
                alt={ui.t("بطاقة فستق")}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-dark-teal text-center">
                <span className="font-label text-label-sm text-pure-white">
                  {ui.t("فستق وكنافة")}
                </span>
              </div>
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden border-4 border-turquoise relative">
              <img
                src="/images/lotus.png"
                alt={ui.t("بطاقة لوتس")}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-dark-teal text-center">
                <span className="font-label text-label-sm text-pure-white">
                  {ui.t("لوتس مقرمش")}
                </span>
              </div>
            </div>
            <div className="aspect-square rounded-3xl bg-dark-teal border-2 border-turquoise/60 flex flex-col items-center justify-center p-5">
              <img
                src="/images/c2bbff40b451.png"
                alt={ui.t("ظهر بطاقة سارد")}
                className="w-20 h-20 object-contain brightness-0 invert"
              />
              <span className="font-label text-label-sm text-ivory mt-3">
                {ui.t("SARD")}
              </span>
            </div>
          </div>
        </section>
        <div className="flex flex-col items-center gap-3 pb-2">
          <button
            type="button"
            className="h-20 w-full rounded-3xl bg-deep-teal text-pure-white font-label text-headline-md inline-flex items-center justify-center gap-4 active:scale-[0.99] transition-transform duration-tap-feedback"
            data-action="start-game"
            onClick={() => ui.action("start-game")}
            disabled={ui.disabled("start-game")}
          >
            <Icon name="play_circle" className="text-headline-md" />
            <span>{ui.t("ابدأ اللعبة")}</span>
          </button>
          <span className="font-body text-body-md text-cocoa">
            {ui.demo
              ? ui.t("نسخة تجريبية • القسيمة غير قابلة للصرف")
              : ui.t("تطبق شروط الحملة • قسيمة واحدة لكل عميل")}
          </span>
        </div>
      </main>
    </div>
  );
}
