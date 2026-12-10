import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_07_flavors_fillings design. */
export default function FlavorsScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="flavors"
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
          <span className="px-4 py-1.5 rounded-full bg-deep-teal text-pure-white font-label text-label-sm">
            {ui.t("الخطوة ٢ من ٣")}
          </span>
          <div className="flex items-center gap-2">
            <span className="w-10 h-2 rounded-full bg-turquoise"></span>
            <span className="w-10 h-2 rounded-full bg-deep-teal"></span>
            <span className="w-10 h-2 rounded-full bg-ivory-warm"></span>
          </div>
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
        <section className="flex items-end justify-between">
          <div>
            <span className="font-label text-label-lg text-deep-teal">
              {ui.t("اختر نكهة أو أكثر لنخصّص توصياتك")}
            </span>
            <h1 className="font-display text-display-lg text-dark-teal mt-1 text-balance">
              {ui.t("شو النكهات اللي بتعشقها؟")}
            </h1>
          </div>
          <span
            id="flavor-count"
            className="px-5 py-2.5 rounded-full bg-turquoise-soft text-deep-teal font-label text-label-lg"
          >
            {ui.value("selection-count")}
          </span>
        </section>
        <section className="grid grid-cols-3 gap-6 flex-1">
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:pistachio",
              "flavor-tile rounded-3xl bg-deep-teal text-pure-white border-4 border-gold p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:pistachio"
            onClick={() => ui.action("flavor:pistachio")}
            aria-pressed={ui.selected("flavor:pistachio")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-pistachio">
              <img
                src="/images/pistachio.png"
                alt={ui.t("الفستق")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-pure-white">
                {ui.t("الفستق")}
              </p>
              <p className="font-body text-body-md text-ivory">
                {ui.t("فستق حلبي وكنافة")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
              {ui.value("choice:flavor:pistachio")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:caramel",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-caramel/40 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:caramel"
            onClick={() => ui.action("flavor:caramel")}
            aria-pressed={ui.selected("flavor:caramel")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-caramel/50">
              <img
                src="/images/caramel.png"
                alt={ui.t("الكراميل")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("الكراميل")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("زبدة بسكوت مكرمل")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:caramel")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:hazelnut",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-cocoa/25 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:hazelnut"
            onClick={() => ui.action("flavor:hazelnut")}
            aria-pressed={ui.selected("flavor:hazelnut")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-cocoa/30">
              <img
                src="/images/edcf4cc82aee.png"
                alt={ui.t("البندق")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("البندق")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("كريمة الجندويا الغنية")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:hazelnut")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:coconut",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-turquoise/40 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:coconut"
            onClick={() => ui.action("flavor:coconut")}
            aria-pressed={ui.selected("flavor:coconut")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-turquoise/40">
              <img
                src="/images/coconut.png"
                alt={ui.t("جوز الهند")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("جوز الهند")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("حشوة رافاييلو البيضاء")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:coconut")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:cocoa",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-cocoa/30 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:cocoa"
            onClick={() => ui.action("flavor:cocoa")}
            aria-pressed={ui.selected("flavor:cocoa")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-cocoa/40">
              <img
                src="/images/layers.png"
                alt={ui.t("الكاكاو")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("الكاكاو")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("طبقات شوكولاتة أصيلة")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:cocoa")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:lotus",
              "flavor-tile rounded-3xl bg-deep-teal text-pure-white border-4 border-gold p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:lotus"
            onClick={() => ui.action("flavor:lotus")}
            aria-pressed={ui.selected("flavor:lotus")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-caramel">
              <img
                src="/images/lotus.png"
                alt={ui.t("اللوتس")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-pure-white">
                {ui.t("اللوتس")}
              </p>
              <p className="font-body text-body-md text-ivory">
                {ui.t("كريم اللوتس المقرمش")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
              {ui.value("choice:flavor:lotus")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:oreo",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-deep-teal/20 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:oreo"
            onClick={() => ui.action("flavor:oreo")}
            aria-pressed={ui.selected("flavor:oreo")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-deep-teal/25">
              <img
                src="/images/oreo.png"
                alt={ui.t("الأوريو")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("الأوريو")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("كريمة الفانيلا والكاكاو")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:oreo")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:nuts",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-gold/40 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:nuts"
            onClick={() => ui.action("flavor:nuts")}
            aria-pressed={ui.selected("flavor:nuts")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gold/50">
              <img
                src="/images/nuts.png"
                alt={ui.t("المكسرات")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("المكسرات")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("لوز وكاجو محمص")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:nuts")}
            </span>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "flavor:dates",
              "flavor-tile rounded-3xl bg-pure-white text-dark-teal border-2 border-cocoa/30 p-6 flex flex-col items-center justify-between text-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="flavor:dates"
            onClick={() => ui.action("flavor:dates")}
            aria-pressed={ui.selected("flavor:dates")}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-cocoa/35">
              <img
                src="/images/dates.png"
                alt={ui.t("التمر والفواكه")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3">
              <p className="font-headline text-headline-md text-dark-teal">
                {ui.t("التمر")}
              </p>
              <p className="font-body text-body-md text-cocoa">
                {ui.t("تمر فلسطيني مغطى")}
              </p>
            </div>
            <span className="badge-pill mt-2 px-4 py-1 rounded-full bg-ivory-warm text-deep-teal font-label text-label-sm">
              {ui.value("choice:flavor:dates")}
            </span>
          </button>
        </section>
        <footer className="pt-2 flex items-center justify-between gap-6">
          <button
            type="button"
            className="h-16 px-8 rounded-2xl bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center gap-3 active:scale-95 transition-transform duration-tap-feedback"
            data-action="back"
            onClick={() => ui.action("back")}
          >
            <Icon name="arrow_forward" className="text-title-md" />
            <span>{ui.t("السابق")}</span>
          </button>
          <button
            type="button"
            className="h-16 px-12 rounded-2xl bg-deep-teal text-pure-white font-label text-title-md inline-flex items-center gap-3 active:scale-95 transition-transform duration-tap-feedback"
            data-action="next:occasion"
            onClick={() => ui.action("next:occasion")}
            disabled={ui.disabled("next:occasion")}
          >
            <span>{ui.t("التالي: المناسبة")}</span>
            <Icon name="arrow_back" className="text-title-lg" />
          </button>
        </footer>
      </main>
    </div>
  );
}
