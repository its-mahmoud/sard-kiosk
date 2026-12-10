import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_05_taste_intro design. */
export default function TasteScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="taste"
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
            {ui.t("رحلة اكتشاف الذوق")}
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
        <section className="bg-deep-teal text-pure-white rounded-3xl p-12 border-2 border-gold/50 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-dark-teal font-label text-label-sm">
              <Icon name="auto_awesome" className="text-label-lg" />
              <span>{ui.t("٣ خطوات ممتعة فقط")}</span>
            </span>
            <span className="font-label text-label-sm text-ivory">
              {ui.t("بدون تسجيل دخول")}
            </span>
          </div>
          <div className="my-8">
            <h1 className="font-display text-display-lg text-pure-white text-balance">
              {ui.t("لكل شخص ذوق...")}
              <br />
              <span className="text-turquoise">{ui.t("شو ذوقك؟")}</span>
            </h1>
            <p className="font-body text-title-lg text-ivory mt-5 max-w-[36ch] text-pretty">
              {ui.t(
                "خلّينا نكتشف الشوكولاتة اللي بتناسبك بناءً على نوع الكاكاو المفضل لديك، النكهات التي تعشقها، ومناسبتك اليوم.",
              )}
            </p>
          </div>
          <div className="flex items-center gap-5 pt-4">
            <button
              type="button"
              className="h-16 px-10 rounded-2xl bg-turquoise text-dark-teal font-label text-title-md inline-flex items-center gap-3 active:scale-95 transition-transform duration-tap-feedback"
              data-action="go:types"
              onClick={() => ui.action("go:types")}
            >
              <span>{ui.t("ابدأ الاكتشاف")}</span>
              <Icon name="arrow_back" className="text-title-lg" />
            </button>
            <span className="font-body text-body-md text-ivory">
              {ui.t("يستغرق أقل من ٣٠ ثانية")}
            </span>
          </div>
        </section>
        <section className="grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-5 rounded-3xl overflow-hidden border border-gold/40 bg-pure-white min-h-[460px] relative">
            <img
              src="/images/6571300a91c5.png"
              alt={ui.t("طبقات الشوكولاتة والحشوات")}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-dark-teal text-pure-white">
              <p className="font-label text-label-sm text-ivory">
                {ui.t("تنوع القوام")}
              </p>
              <p className="font-title text-title-md mt-1">
                {ui.t("حشوات كريمية ومقرمشة")}
              </p>
            </div>
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-6">
            <div className="rounded-3xl bg-pure-white border border-pistachio/50 p-6 flex flex-col justify-between">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-ivory-warm mx-auto">
                <img
                  src="/images/pistachio.png"
                  alt={ui.t("نكهة الفستق")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center mt-4">
                <p className="font-title text-title-md text-dark-teal">
                  {ui.t("عشاق الفستق والداكنة")}
                </p>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.t("نكهات شرقية أصيلة")}
                </p>
              </div>
            </div>
            <div className="rounded-3xl bg-pure-white border border-caramel/50 p-6 flex flex-col justify-between">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-ivory-warm mx-auto">
                <img
                  src="/images/lotus.png"
                  alt={ui.t("نكهة اللوتس والكراميل")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center mt-4">
                <p className="font-title text-title-md text-dark-teal">
                  {ui.t("محبو الكراميل واللوتس")}
                </p>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.t("دفء البسكوت المكرمل")}
                </p>
              </div>
            </div>
            <div className="col-span-2 rounded-3xl bg-turquoise-soft border border-turquoise/40 p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-deep-teal text-pure-white flex items-center justify-center shrink-0">
                  <Icon name="redeem" className="text-headline-md" />
                </div>
                <div>
                  <p className="font-title text-title-md text-dark-teal">
                    {ui.t("توصيات مخصصة للهدايا أو لك شخصياً")}
                  </p>
                  <p className="font-body text-body-md text-deep-teal">
                    {ui.t("نرشح لك المنتج الأنسب مع فرصة ربح خصم ٢٠٪ بعد ذلك")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pure-white rounded-3xl p-7 border border-deep-teal/15 grid grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-ivory-warm text-deep-teal font-title text-title-md flex items-center justify-center shrink-0">
              {ui.t("١")}
            </span>
            <div>
              <p className="font-title text-title-md text-dark-teal">
                {ui.t("نوع الشوكولاتة")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("داكنة، حليب، أم بيضاء")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-ivory-warm text-deep-teal font-title text-title-md flex items-center justify-center shrink-0">
              {ui.t("٢")}
            </span>
            <div>
              <p className="font-title text-title-md text-dark-teal">
                {ui.t("النكهات والحشوات")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("اختر ما تفضله بلا قيود")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-ivory-warm text-deep-teal font-title text-title-md flex items-center justify-center shrink-0">
              {ui.t("٣")}
            </span>
            <div>
              <p className="font-title text-title-md text-dark-teal">
                {ui.t("المناسبة")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("لك شخصياً أو كهدية مميزة")}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
