import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_06_chocolate_type design. */
export default function TypesScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="types"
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
            {ui.t("الخطوة ١ من ٣")}
          </span>
          <div className="flex items-center gap-2">
            <span className="w-10 h-2 rounded-full bg-deep-teal"></span>
            <span className="w-10 h-2 rounded-full bg-ivory-warm"></span>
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
              {ui.t("يمكنك اختيار أكثر من نوع")}
            </span>
            <h1 className="font-display text-display-lg text-dark-teal mt-1 text-balance">
              {ui.t("أي نوع شوكولاتة بتحب؟")}
            </h1>
          </div>
          <span
            id="sel-count"
            className="px-5 py-2.5 rounded-full bg-turquoise-soft text-deep-teal font-label text-label-lg"
          >
            {ui.value("selection-count")}
          </span>
        </section>
        <section className="flex-1 flex flex-col gap-6 justify-center">
          <button
            type="button"
            className={ui.choiceClass(
              "type:dark",
              "type-card w-full text-right rounded-3xl bg-deep-teal text-pure-white border-4 border-gold p-7 grid grid-cols-12 gap-7 items-center active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="type:dark"
            onClick={() => ui.action("type:dark")}
            aria-pressed={ui.selected("type:dark")}
          >
            <div className="col-span-4 h-56 rounded-2xl overflow-hidden border border-gold/40">
              <img
                src="/images/pistachio.png"
                alt={ui.t("الشوكولاتة الداكنة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                {ui.t("نكهة كاكاو مركّزة")}
              </span>
              <h2 className="font-headline text-headline-lg text-pure-white">
                {ui.t("الشوكولاتة الداكنة")}
              </h2>
              <p className="font-body text-body-lg text-ivory">
                {ui.t("طعم عميق ومتوازن لعشاق الكاكاو الأصيل وقليل الحلاوة.")}
              </p>
            </div>
            <div className="col-span-2 flex justify-end">
              <span className="check-badge w-14 h-14 rounded-full bg-gold text-dark-teal flex items-center justify-center">
                {ui.value("choice:type:dark")}
              </span>
            </div>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "type:milk",
              "type-card w-full text-right rounded-3xl bg-pure-white text-dark-teal border-2 border-deep-teal/15 p-7 grid grid-cols-12 gap-7 items-center active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="type:milk"
            onClick={() => ui.action("type:milk")}
            aria-pressed={ui.selected("type:milk")}
          >
            <div className="col-span-4 h-56 rounded-2xl overflow-hidden">
              <img
                src="/images/edcf4cc82aee.png"
                alt={ui.t("شوكولاتة الحليب")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-ivory-warm text-cocoa font-label text-label-sm">
                {ui.t("ناعمة وكريمية")}
              </span>
              <h2 className="font-headline text-headline-lg text-dark-teal">
                {ui.t("شوكولاتة الحليب")}
              </h2>
              <p className="font-body text-body-lg text-cocoa">
                {ui.t("قوام مخملي دافئ يمتزج بانسيابية مع البندق والكراميل.")}
              </p>
            </div>
            <div className="col-span-2 flex justify-end">
              <span className="check-badge w-14 h-14 rounded-full border-2 border-deep-teal/25 text-deep-teal/30 flex items-center justify-center">
                {ui.value("choice:type:milk")}
              </span>
            </div>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "type:white",
              "type-card w-full text-right rounded-3xl bg-pure-white text-dark-teal border-2 border-deep-teal/15 p-7 grid grid-cols-12 gap-7 items-center active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="type:white"
            onClick={() => ui.action("type:white")}
            aria-pressed={ui.selected("type:white")}
          >
            <div className="col-span-4 h-56 rounded-2xl overflow-hidden">
              <img
                src="/images/coconut.png"
                alt={ui.t("الشوكولاتة البيضاء")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-ivory-warm text-cocoa font-label text-label-sm">
                {ui.t("حلاوة رقيقة")}
              </span>
              <h2 className="font-headline text-headline-lg text-dark-teal">
                {ui.t("الشوكولاتة البيضاء")}
              </h2>
              <p className="font-body text-body-lg text-cocoa">
                {ui.t(
                  "زبدة كاكاو ناعمة تبرز نكهات جوز الهند، الفانيلا، والتوت.",
                )}
              </p>
            </div>
            <div className="col-span-2 flex justify-end">
              <span className="check-badge w-14 h-14 rounded-full border-2 border-deep-teal/25 text-deep-teal/30 flex items-center justify-center">
                {ui.value("choice:type:white")}
              </span>
            </div>
          </button>
        </section>
        <footer className="pt-4 flex items-center justify-between gap-6">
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
            data-action="next:flavors"
            onClick={() => ui.action("next:flavors")}
            disabled={ui.disabled("next:flavors")}
          >
            <span>{ui.t("التالي: النكهات والحشوات")}</span>
            <Icon name="arrow_back" className="text-title-lg" />
          </button>
        </footer>
      </main>
    </div>
  );
}
