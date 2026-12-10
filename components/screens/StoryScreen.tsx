import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_10_our_story design. */
export default function StoryScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="story"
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
            {ui.t("قصة سارد")}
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
        <section className="bg-pure-white rounded-3xl p-10 border border-gold/40 grid grid-cols-12 gap-8 items-center">
          <div className="col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-1 bg-gold"></span>
              <span className="font-label text-label-lg text-cocoa">
                {ui.t("هوية فلسطينية • ذوق معاصر")}
              </span>
            </div>
            <h1 className="font-display text-display-lg text-dark-teal text-balance">
              {ui.t("كل قضمة بتحكي حكاية")}
            </h1>
            <p className="font-body text-title-lg text-cocoa text-pretty">
              {ui.t(
                "وُلدت سارد للشوكولاتة من شغفٍ بتقديم الضيافة الفلسطينية في قالبٍ عصري أنيق، حيث تلتقي النكهات التراثية الدافئة بحرفية الشوكولاتة الفاخرة.",
              )}
            </p>
          </div>
          <div className="col-span-5 h-72 rounded-3xl overflow-hidden border border-turquoise/40">
            <img
              src="/images/gift-box.png"
              alt={ui.t("تغليف سارد الفيروزي الفاخر")}
              className="w-full h-full object-cover"
            />
          </div>
        </section>
        <section className="grid grid-cols-12 gap-6 items-stretch flex-1">
          <article className="col-span-6 bg-deep-teal text-pure-white rounded-3xl overflow-hidden flex flex-col justify-between">
            <div className="h-64 overflow-hidden">
              <img
                src="/images/31ab7d9e320f.png"
                alt={ui.t("شوكولاتة بالمكسرات والفواكه والتمور")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between gap-3">
              <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                {ui.t("أصالة وابتكار")}
              </span>
              <h2 className="font-headline text-headline-md text-pure-white">
                {ui.t("نكهات من الذاكرة بروحٍ حديثة")}
              </h2>
              <p className="font-body text-body-lg text-ivory text-pretty">
                {ui.t(
                  "من التمر المغطى بالشوكولاتة والمكسرات المحمصة إلى الكنافة المقرمشة والفستق الحلبي، نصنع كل قطعة لتروي حكاية مكان وذكرى.",
                )}
              </p>
            </div>
          </article>
          <div className="col-span-6 flex flex-col gap-6">
            <article className="flex-1 bg-pure-white rounded-3xl border border-gold/40 p-7 flex items-center gap-6">
              <img
                src="/images/layers.png"
                alt={ui.t("طبقات شوكولاتة سارد")}
                className="w-36 h-36 rounded-2xl object-cover shrink-0"
              />
              <div>
                <span className="font-label text-label-sm text-deep-teal">
                  {ui.t("شغف التفاصيل")}
                </span>
                <h3 className="font-headline text-headline-md text-dark-teal mt-1">
                  {ui.t("طبقات متقنة")}
                </h3>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.t(
                    "توازن مدروس بين القوام المقرمش والحشوات الكريمية في كل لوح وقطعة.",
                  )}
                </p>
              </div>
            </article>
            <article className="flex-1 bg-pure-white rounded-3xl border border-turquoise/40 p-7 flex items-center gap-6">
              <img
                src="/images/seasonal.png"
                alt={ui.t("صواني وهدايا سارد")}
                className="w-36 h-36 rounded-2xl object-cover shrink-0"
              />
              <div>
                <span className="font-label text-label-sm text-deep-teal">
                  {ui.t("فن الإهداء")}
                </span>
                <h3 className="font-headline text-headline-md text-dark-teal mt-1">
                  {ui.t("لحظات لا تُنسى")}
                </h3>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.t(
                    "تصميمات وتنسيقات هدايا تعبّر عن الذوق الرفيع في كل مناسبة.",
                  )}
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="rounded-3xl bg-turquoise-soft border border-turquoise/40 p-8 flex items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-headline-md text-dark-teal">
              {ui.t("جاهز لتعيش الحكاية؟")}
            </h2>
            <p className="font-body text-body-lg text-deep-teal mt-1">
              {ui.t("استعرض تشكيلاتنا أو اكتشف النكهة التي تشبه ذوقك الآن.")}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              className="h-16 px-8 rounded-2xl bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg active:scale-95 transition-transform duration-tap-feedback"
              data-action="go:collections"
              onClick={() => ui.action("go:collections")}
            >
              {ui.t("تصفّح المنتجات")}
            </button>
            <button
              type="button"
              className="h-16 px-8 rounded-2xl bg-deep-teal text-pure-white font-label text-label-lg inline-flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
              data-action="go:taste"
              onClick={() => ui.action("go:taste")}
            >
              <span>{ui.t("اكتشف ذوقك")}</span>
              <Icon name="arrow_back" className="text-title-md" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
