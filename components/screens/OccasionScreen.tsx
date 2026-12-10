import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_08_occasion design. */
export default function OccasionScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="occasion"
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
            {ui.t("الخطوة ٣ من ٣")}
          </span>
          <div className="flex items-center gap-2">
            <span className="w-10 h-2 rounded-full bg-turquoise"></span>
            <span className="w-10 h-2 rounded-full bg-turquoise"></span>
            <span className="w-10 h-2 rounded-full bg-deep-teal"></span>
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
              {ui.t("خطوة اختيارية تساعدنا في ترشيح التغليف المناسب")}
            </span>
            <h1 className="font-display text-display-lg text-dark-teal mt-1 text-balance">
              {ui.t("الشوكولاتة لمين؟")}
            </h1>
          </div>
          <button
            type="button"
            className="h-14 px-6 rounded-full bg-ivory-warm text-deep-teal font-label text-label-lg active:scale-95 transition-transform duration-tap-feedback"
            data-action="skip"
            onClick={() => ui.action("skip")}
          >
            {ui.t("تخطي هذه الخطوة")}
          </button>
        </section>
        <section className="grid grid-cols-2 gap-7 flex-1">
          <button
            type="button"
            className={ui.choiceClass(
              "occasion:self",
              "occ-card text-right rounded-3xl bg-pure-white border-2 border-deep-teal/15 overflow-hidden flex flex-col justify-between active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="occasion:self"
            onClick={() => ui.action("occasion:self")}
            aria-pressed={ui.selected("occasion:self")}
          >
            <div className="h-64 w-full overflow-hidden">
              <img
                src="/images/6571300a91c5.png"
                alt={ui.t("إلي شخصياً")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-turquoise-soft text-deep-teal font-label text-label-sm">
                  {ui.t("لحظة دلال")}
                </span>
                <h2 className="font-headline text-headline-lg text-dark-teal mt-2">
                  {ui.t("إلي شخصياً")}
                </h2>
                <p className="font-body text-body-lg text-cocoa mt-1">
                  {ui.t("قطع فردية وألواح مختارة لتستمتع بها الآن.")}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-ivory-warm">
                <span className="occ-status font-label text-label-lg text-deep-teal">
                  {ui.value("choice:occasion:self")}
                </span>
                <Icon name="person" className="text-title-lg text-deep-teal" />
              </div>
            </div>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "occasion:gift",
              "occ-card text-right rounded-3xl bg-deep-teal text-pure-white border-4 border-gold overflow-hidden flex flex-col justify-between active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="occasion:gift"
            onClick={() => ui.action("occasion:gift")}
            aria-pressed={ui.selected("occasion:gift")}
          >
            <div className="h-64 w-full overflow-hidden">
              <img
                src="/images/gift-box.png"
                alt={ui.t("هدية لشخص مميز")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                  {ui.t("تغليف فاخر")}
                </span>
                <h2 className="font-headline text-headline-lg text-pure-white mt-2">
                  {ui.t("هدية لشخص مميز")}
                </h2>
                <p className="font-body text-body-lg text-ivory mt-1">
                  {ui.t("علب سارد الأنيقة التي تترك أثراً لا يُنسى.")}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-pure-white/20">
                <span className="occ-status font-label text-label-lg text-pure-white">
                  {ui.value("choice:occasion:gift")}
                </span>
                <Icon
                  name="card_giftcard"
                  className="text-title-lg text-gold"
                />
              </div>
            </div>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "occasion:guests",
              "occ-card text-right rounded-3xl bg-pure-white border-2 border-deep-teal/15 overflow-hidden flex flex-col justify-between active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="occasion:guests"
            onClick={() => ui.action("occasion:guests")}
            aria-pressed={ui.selected("occasion:guests")}
          >
            <div className="h-64 w-full overflow-hidden">
              <img
                src="/images/seasonal.png"
                alt={ui.t("ضيافة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-ivory-warm text-cocoa font-label text-label-sm">
                  {ui.t("كرم الضيافة")}
                </span>
                <h2 className="font-headline text-headline-lg text-dark-teal mt-2">
                  {ui.t("ضيافة")}
                </h2>
                <p className="font-body text-body-lg text-cocoa mt-1">
                  {ui.t("صواني وتشكيلات متنوعة تناسب استقبال ضيوفك.")}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-ivory-warm">
                <span className="occ-status font-label text-label-lg text-deep-teal">
                  {ui.value("choice:occasion:guests")}
                </span>
                <Icon
                  name="diversity_3"
                  className="text-title-lg text-deep-teal"
                />
              </div>
            </div>
          </button>
          <button
            type="button"
            className={ui.choiceClass(
              "occasion:special",
              "occ-card text-right rounded-3xl bg-pure-white border-2 border-deep-teal/15 overflow-hidden flex flex-col justify-between active:scale-[0.99] transition-transform duration-tap-feedback",
            )}
            data-action="occasion:special"
            onClick={() => ui.action("occasion:special")}
            aria-pressed={ui.selected("occasion:special")}
          >
            <div className="h-64 w-full overflow-hidden">
              <img
                src="/images/occasion.png"
                alt={ui.t("مناسبة خاصة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-seasonal-red/10 text-seasonal-red font-label text-label-sm">
                  {ui.t("احتفالات وأعياد")}
                </span>
                <h2 className="font-headline text-headline-lg text-dark-teal mt-2">
                  {ui.t("مناسبة خاصة")}
                </h2>
                <p className="font-body text-body-lg text-cocoa mt-1">
                  {ui.t(
                    "تنسيقات استثنائية للأعياد، التخرج، والمناسبات السعيدة.",
                  )}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-ivory-warm">
                <span className="occ-status font-label text-label-lg text-deep-teal">
                  {ui.value("choice:occasion:special")}
                </span>
                <Icon
                  name="celebration"
                  className="text-title-lg text-deep-teal"
                />
              </div>
            </div>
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
            className="h-16 px-12 rounded-2xl bg-turquoise text-dark-teal font-label text-title-md inline-flex items-center gap-3 active:scale-95 transition-transform duration-tap-feedback"
            data-action="go:recommendations"
            onClick={() => ui.action("go:recommendations")}
          >
            <span>{ui.t("اعرض توصياتي المخصصة")}</span>
            <Icon name="auto_awesome" className="text-title-lg" />
          </button>
        </footer>
      </main>
    </div>
  );
}
