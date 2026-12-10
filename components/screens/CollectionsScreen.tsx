import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_03_collections design. */
export default function CollectionsScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="collections"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={ui.t("رجوع")}
            className="w-14 h-14 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback"
            data-action="back"
            onClick={() => ui.action("back")}
          >
            <Icon name="arrow_forward" className="text-title-lg" />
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
          <div className="flex items-center gap-4 pr-2">
            <div className="w-14 h-14 rounded-2xl bg-pure-white border border-gold/40 flex items-center justify-center p-2">
              <img
                src="/images/c2bbff40b451.png"
                alt={ui.t("شعار سارد")}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-headline text-headline-md text-dark-teal leading-none">
                {ui.t("اكتشف منتجاتنا")}
              </p>
              <p className="text-label-sm text-deep-teal mt-1">
                {ui.t("كتالوج سارد التفاعلي")}
              </p>
            </div>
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
      <main className="flex-1 px-12 py-8 flex flex-col gap-8">
        <nav
          aria-label={ui.t("فئات المنتجات")}
          className="flex flex-wrap items-center gap-3"
        >
          <button
            type="button"
            className={ui.chipClass(
              "category:all",
              "cat-chip h-14 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:all"
            onClick={() => ui.action("category:all")}
            aria-pressed={ui.selected("category:all")}
          >
            <span>{ui.t("الكل")}</span>
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "category:filled",
              "cat-chip h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:filled"
            onClick={() => ui.action("category:filled")}
            aria-pressed={ui.selected("category:filled")}
          >
            <span>{ui.t("شوكولاتة محشوة")}</span>
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "category:bars",
              "cat-chip h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:bars"
            onClick={() => ui.action("category:bars")}
            aria-pressed={ui.selected("category:bars")}
          >
            <span>{ui.t("ألواح الشوكولاتة")}</span>
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "category:gifts",
              "cat-chip h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:gifts"
            onClick={() => ui.action("category:gifts")}
            aria-pressed={ui.selected("category:gifts")}
          >
            <span>{ui.t("علب الهدايا")}</span>
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "category:dates",
              "cat-chip h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:dates"
            onClick={() => ui.action("category:dates")}
            aria-pressed={ui.selected("category:dates")}
          >
            <span>{ui.t("تمور مغطاة")}</span>
          </button>
          <button
            type="button"
            className={ui.chipClass(
              "category:seasonal",
              "cat-chip h-14 px-6 rounded-full bg-pure-white border border-deep-teal/20 text-deep-teal font-label text-label-lg inline-flex items-center justify-center active:scale-95 transition-transform duration-tap-feedback",
            )}
            data-action="category:seasonal"
            onClick={() => ui.action("category:seasonal")}
            aria-pressed={ui.selected("category:seasonal")}
          >
            <span>{ui.t("مجموعات موسمية")}</span>
          </button>
        </nav>
        {(ui.category === "all" ||
          ui.category === ui.value("catalog:box:category")) && (
          <section
            data-cat="gifts"
            className="catalog-item grid grid-cols-12 gap-7 items-stretch"
            data-catalog-id="box"
          >
            <div className="col-span-7 bg-deep-teal text-pure-white rounded-3xl p-9 flex flex-col justify-between min-h-[400px]">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                  <Icon name="workspace_premium" className="text-label-lg" />
                  <span>{ui.t("الإصدار الأيقوني")}</span>
                </span>
                <h1 className="font-display text-headline-lg text-pure-white mt-5 text-balance">
                  {ui.value("catalog:box:name")}
                </h1>
                <p className="font-body text-body-lg text-ivory mt-3 text-pretty">
                  {ui.value("catalog:box:description")}
                </p>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-pure-white/20">
                <button
                  type="button"
                  className="h-14 px-7 rounded-2xl bg-turquoise text-dark-teal font-label text-label-lg inline-flex items-center gap-2.5 active:scale-95 transition-transform duration-tap-feedback"
                  data-action="product:box"
                  onClick={() => ui.action("product:box")}
                >
                  <span>{ui.t("عرض التفاصيل")}</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </button>
                <span className="text-label-sm text-ivory">
                  {ui.t("تشكيلة هدايا وضيافة")}
                </span>
              </div>
            </div>
            <div className="col-span-5 rounded-3xl overflow-hidden border border-turquoise/40 bg-turquoise-soft min-h-[400px]">
              <img
                src={ui.image("catalog:box")}
                alt={ui.value("catalog:box:name") as string}
                className="w-full h-full object-cover"
              />
            </div>
          </section>
        )}
        <section className="grid grid-cols-12 gap-6 items-stretch">
          {(ui.category === "all" ||
            ui.category === ui.value("catalog:layers:category")) && (
            <article
              data-cat="bars"
              className="catalog-item col-span-6 bg-pure-white rounded-3xl border border-gold/40 overflow-hidden flex flex-col justify-between"
              data-catalog-id="layers"
            >
              <div className="h-64 overflow-hidden bg-ivory-warm">
                <img
                  src={ui.image("catalog:layers")}
                  alt={ui.value("catalog:layers:name") as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-ivory-warm text-cocoa font-label text-label-sm">
                    {ui.t("ألواح الشوكولاتة")}
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-teal mt-2">
                    {ui.value("catalog:layers:name")}
                  </h2>
                  <p className="font-body text-body-md text-cocoa mt-1">
                    {ui.value("catalog:layers:description")}
                  </p>
                </div>
                <button
                  type="button"
                  className="h-14 px-6 rounded-2xl bg-ivory-warm text-deep-teal font-label text-label-lg inline-flex items-center justify-between active:scale-95 transition-transform duration-tap-feedback"
                  data-action="product:layers"
                  onClick={() => ui.action("product:layers")}
                >
                  <span>{ui.t("اكتشف المكونات")}</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </button>
              </div>
            </article>
          )}
          {(ui.category === "all" ||
            ui.category === ui.value("catalog:pistachio:category")) && (
            <article
              data-cat="filled"
              className="catalog-item col-span-6 bg-pure-white rounded-3xl border border-pistachio/60 overflow-hidden flex flex-col justify-between"
              data-catalog-id="pistachio"
            >
              <div className="h-64 overflow-hidden bg-ivory-warm">
                <img
                  src={ui.image("catalog:pistachio")}
                  alt={ui.value("catalog:pistachio:name") as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-pistachio/25 text-cocoa font-label text-label-sm">
                    {ui.t("شوكولاتة محشوة")}
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-teal mt-2">
                    {ui.value("catalog:pistachio:name")}
                  </h2>
                  <p className="font-body text-body-md text-cocoa mt-1">
                    {ui.value("catalog:pistachio:description")}
                  </p>
                </div>
                <button
                  type="button"
                  className="h-14 px-6 rounded-2xl bg-ivory-warm text-deep-teal font-label text-label-lg inline-flex items-center justify-between active:scale-95 transition-transform duration-tap-feedback"
                  data-action="product:pistachio"
                  onClick={() => ui.action("product:pistachio")}
                >
                  <span>{ui.t("اكتشف المكونات")}</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </button>
              </div>
            </article>
          )}
          {(ui.category === "all" ||
            ui.category === ui.value("catalog:lotus:category")) && (
            <article
              data-cat="filled"
              className="catalog-item col-span-4 bg-pure-white rounded-3xl border border-caramel/40 p-5 flex flex-col justify-between gap-4"
              data-catalog-id="lotus"
            >
              <div className="h-44 rounded-2xl overflow-hidden bg-ivory-warm">
                <img
                  src={ui.image("catalog:lotus")}
                  alt={ui.value("catalog:lotus:name") as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-title text-title-lg text-dark-teal">
                  {ui.value("catalog:lotus:name")}
                </h3>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.value("catalog:lotus:description")}
                </p>
              </div>
              <button
                type="button"
                className="h-14 px-4 rounded-xl bg-turquoise-soft text-deep-teal font-label text-label-lg flex items-center justify-between"
                data-action="product:lotus"
                onClick={() => ui.action("product:lotus")}
              >
                <span>{ui.t("التفاصيل")}</span>
                <Icon name="arrow_back" className="text-title-md" />
              </button>
            </article>
          )}
          {(ui.category === "all" ||
            ui.category === ui.value("catalog:nuts:category")) && (
            <article
              data-cat="bars"
              className="catalog-item col-span-4 bg-pure-white rounded-3xl border border-gold/40 p-5 flex flex-col justify-between gap-4"
              data-catalog-id="nuts"
            >
              <div className="h-44 rounded-2xl overflow-hidden bg-ivory-warm">
                <img
                  src={ui.image("catalog:nuts")}
                  alt={ui.value("catalog:nuts:name") as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-title text-title-lg text-dark-teal">
                  {ui.value("catalog:nuts:name")}
                </h3>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.value("catalog:nuts:description")}
                </p>
              </div>
              <button
                type="button"
                className="h-14 px-4 rounded-xl bg-turquoise-soft text-deep-teal font-label text-label-lg flex items-center justify-between"
                data-action="product:nuts"
                onClick={() => ui.action("product:nuts")}
              >
                <span>{ui.t("التفاصيل")}</span>
                <Icon name="arrow_back" className="text-title-md" />
              </button>
            </article>
          )}
          {(ui.category === "all" ||
            ui.category === ui.value("catalog:seasonal:category")) && (
            <article
              data-cat="seasonal"
              className="catalog-item col-span-4 bg-pure-white rounded-3xl border border-seasonal-red/30 p-5 flex flex-col justify-between gap-4"
              data-catalog-id="seasonal"
            >
              <div className="h-44 rounded-2xl overflow-hidden bg-ivory-warm">
                <img
                  src={ui.image("catalog:seasonal")}
                  alt={ui.value("catalog:seasonal:name") as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-seasonal-red/10 text-seasonal-red font-label text-label-sm mb-1">
                  {ui.t("إصدار موسمي")}
                </span>
                <h3 className="font-title text-title-lg text-dark-teal">
                  {ui.value("catalog:seasonal:name")}
                </h3>
                <p className="font-body text-body-md text-cocoa mt-1">
                  {ui.value("catalog:seasonal:description")}
                </p>
              </div>
              <button
                type="button"
                className="h-14 px-4 rounded-xl bg-turquoise-soft text-deep-teal font-label text-label-lg flex items-center justify-between"
                data-action="product:seasonal"
                onClick={() => ui.action("product:seasonal")}
              >
                <span>{ui.t("التفاصيل")}</span>
                <Icon name="arrow_back" className="text-title-md" />
              </button>
            </article>
          )}
        </section>
        {ui.slot("extra-catalog")}
      </main>
      <footer className="px-12 py-5 bg-pure-white/90 border-t border-deep-teal/10 flex items-center justify-between">
        <div className="flex items-center gap-3 text-deep-teal font-label text-label-lg">
          <Icon name="storefront" className="text-title-lg" />
          <span>{ui.t("اختر ما يعجبك واطلبه مباشرة من الكاشير")}</span>
        </div>
        <span className="font-headline text-title-md text-cocoa">
          {ui.t("كل قضمة بتحكي حكاية")}
        </span>
      </footer>
    </div>
  );
}
