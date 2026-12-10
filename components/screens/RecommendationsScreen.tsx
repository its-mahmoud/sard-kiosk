import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_09_recommendations design. */
export default function RecommendationsScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="recommendations"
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
            {ui.t("نتيجة اكتشاف الذوق")}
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
      <main className="flex-1 px-12 py-8 flex flex-col justify-between gap-7">
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-display-lg text-dark-teal text-balance">
              {ui.t("لقينا الشوكولاتة اللي بتشبه ذوقك!")}
            </h1>
            <button
              type="button"
              className="h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center gap-2 shrink-0 active:scale-95 transition-transform duration-tap-feedback"
              data-action="go:types"
              onClick={() => ui.action("go:types")}
            >
              <Icon name="tune" className="text-title-md" />
              <span>{ui.t("تعديل التفضيلات")}</span>
            </button>
          </div>
          {ui.slot("preferences")}
        </section>
        <section className="grid grid-cols-12 gap-7 items-stretch">
          <div className="col-span-5 rounded-3xl overflow-hidden border-2 border-gold/60 bg-pure-white min-h-[420px] relative">
            <img
              src={ui.image("recommendation")}
              alt={ui.value("recommendation-name") as string}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-gold text-dark-teal font-label text-label-sm">
              {ui.t("التطابق الأول لذوقك")}
            </div>
          </div>
          <div className="col-span-7 bg-deep-teal text-pure-white rounded-3xl p-9 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-turquoise text-dark-teal font-label text-label-sm">
                {ui.value("recommendation-score")}
              </span>
              <h2 className="font-headline text-headline-lg text-pure-white mt-4 text-balance">
                {ui.value("recommendation-name")}
              </h2>
              <p className="font-body text-body-lg text-ivory mt-3 text-pretty">
                {ui.value("recommendation-description")}
              </p>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-pure-white/20">
              <button
                type="button"
                className="h-14 px-8 rounded-2xl bg-pure-white text-deep-teal font-label text-label-lg inline-flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
                data-action="cashier:recommendation"
                onClick={() => ui.action("cashier:recommendation")}
              >
                <span>{ui.t("اطلبها من الكاشير")}</span>
                <Icon name="point_of_sale" className="text-title-md" />
              </button>
              <button
                type="button"
                className="h-14 px-6 rounded-2xl border border-pure-white/30 text-pure-white font-label text-label-lg"
                data-action="recommendation"
                onClick={() => ui.action("recommendation")}
              >
                {ui.t("التفاصيل الكاملة")}
              </button>
            </div>
          </div>
        </section>
        {ui.slot("recommendation-extras")}
        <div className="flex justify-center">
          <button
            type="button"
            className="h-14 px-8 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
            data-action="go:collections"
            onClick={() => ui.action("go:collections")}
          >
            <span>{ui.t("استكشف المزيد من المنتجات")}</span>
            <Icon name="grid_view" className="text-title-md" />
          </button>
        </div>
        <section className="rounded-3xl bg-dark-teal text-pure-white p-9 border-2 border-gold/60 flex items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="inline-block w-fit px-4 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
              {ui.t("مكافأة فورية")}
            </span>
            <h2 className="font-headline text-headline-lg text-pure-white">
              {ui.t("اكتشفت ذوقك؟ هلا دورك تربح!")}
            </h2>
            <p className="font-body text-body-lg text-ivory">
              {ui.t(
                "العب لعبة مطابقة الشوكولاتة واحصل على خصم ٢٠٪ عند الكاشير.",
              )}
            </p>
          </div>
          <button
            type="button"
            className="h-16 px-9 rounded-2xl bg-gold text-dark-teal font-label text-title-md inline-flex items-center gap-3 shrink-0 active:scale-95 transition-transform duration-tap-feedback"
            data-action="go:game-intro"
            onClick={() => ui.action("go:game-intro")}
          >
            <Icon name="extension" className="text-title-lg" />
            <span>{ui.t("العب واربح خصم ٢٠٪")}</span>
          </button>
        </section>
      </main>
    </div>
  );
}
