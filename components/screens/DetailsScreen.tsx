import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_04_product_details design. */
export default function DetailsScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="details"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={ui.t("رجوع إلى الكتالوج")}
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
            {ui.t("تفاصيل المنتج")}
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
      <main className="flex-1 px-12 py-8 flex flex-col gap-7">
        <section className="grid grid-cols-12 gap-7 items-stretch">
          <div className="col-span-8 rounded-3xl overflow-hidden border border-gold/40 bg-pure-white relative min-h-[540px]">
            <img
              src={ui.image("product")}
              alt={ui.value("product-name") as string}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-dark-teal text-pure-white font-label text-label-sm">
              {ui.value("product-category")}
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-6">
            <div className="flex-1 rounded-3xl overflow-hidden border border-turquoise/40 bg-pure-white relative">
              <img
                src="/images/6571300a91c5.png"
                alt={ui.t("مقطع عرضي لطبقات الشوكولاتة والحشوة")}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-dark-teal text-pure-white">
                <p className="font-label text-label-sm text-ivory">
                  {ui.t("مقطع عرضي")}
                </p>
                <p className="font-body text-body-md text-pure-white">
                  {ui.t("طبقات الكريمة والقرمشة")}
                </p>
              </div>
            </div>
            <div className="rounded-3xl bg-turquoise-soft border border-turquoise/40 p-6 flex flex-col justify-center gap-2">
              <span className="font-label text-label-sm text-deep-teal">
                {ui.t("التغليف والهدايا")}
              </span>
              <p className="font-title text-title-md text-dark-teal">
                {ui.t("متوفر كقطع فردية أو ضمن علب هدايا")}
              </p>
            </div>
          </div>
        </section>
        <section className="bg-pure-white rounded-3xl p-9 border border-gold/40 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-pistachio"></span>
                <span className="font-label text-label-sm text-cocoa">
                  {ui.value("product-flavors")}
                </span>
              </div>
              <h1 className="font-display text-headline-lg text-dark-teal text-balance">
                {ui.value("product-name")}
              </h1>
              <p className="font-body text-body-lg text-cocoa mt-3 text-pretty">
                {ui.value("product-description")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-5 pt-4 border-t border-ivory-warm">
            <div className="rounded-2xl bg-ivory p-5 border border-deep-teal/10">
              <span className="font-label text-label-sm text-deep-teal">
                {ui.t("نوع الشوكولاتة")}
              </span>
              <p className="font-title text-title-md text-dark-teal mt-1">
                {ui.value("product-types")}
              </p>
            </div>
            <div className="rounded-2xl bg-ivory p-5 border border-deep-teal/10">
              <span className="font-label text-label-sm text-deep-teal">
                {ui.t("ملف النكهة")}
              </span>
              <p className="font-title text-title-md text-dark-teal mt-1">
                {ui.value("product-profile")}
              </p>
            </div>
            <div className="rounded-2xl bg-ivory p-5 border border-deep-teal/10">
              <span className="font-label text-label-sm text-deep-teal">
                {ui.t("الحشوة الأساسية")}
              </span>
              <p className="font-title text-title-md text-dark-teal mt-1">
                {ui.value("product-flavors")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl bg-ivory-warm p-5">
              <p className="font-label text-label-sm text-cocoa mb-1">
                {ui.t("المكونات")}
              </p>
              <p className="font-body text-body-md text-dark-teal">
                {ui.value("product-ingredients")}
              </p>
            </div>
            <div className="rounded-2xl bg-ivory-warm p-5">
              <p className="font-label text-label-sm text-cocoa mb-1">
                {ui.t("معلومات مسببات الحساسية")}
              </p>
              <p className="font-body text-body-md text-dark-teal">
                {ui.value("product-allergens")}
              </p>
            </div>
          </div>
          <div className="pt-2 flex items-center justify-between gap-6">
            <button
              type="button"
              className="h-16 px-10 rounded-2xl bg-deep-teal text-pure-white font-label text-label-lg inline-flex items-center gap-3 active:scale-95 transition-transform duration-tap-feedback"
              data-action="cashier"
              onClick={() => ui.action("cashier")}
            >
              <Icon name="point_of_sale" className="text-title-lg" />
              <span>{ui.t("اطلبها من الكاشير")}</span>
            </button>
            <span className="font-body text-body-md text-cocoa">
              {ui.t("شاشة عرض فقط • جميع المشتريات تتم عند الكاشير")}
            </span>
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-dark-teal">
              {ui.t("نكهات مشابهة قد تعجبك")}
            </h2>
            <span className="font-label text-label-sm text-deep-teal">
              {ui.t("من نفس المجموعة")}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <button
              type="button"
              className="bg-pure-white rounded-3xl p-4 border border-deep-teal/15 flex items-center gap-4 text-right active:scale-95 transition-transform duration-tap-feedback"
              data-action="product:lotus"
              onClick={() => ui.action("product:lotus")}
            >
              <img
                src="/images/lotus.png"
                alt={ui.t("قالب اللوتس")}
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
              />
              <div>
                <p className="font-title text-title-md text-dark-teal">
                  {ui.t("قالب اللوتس")}
                </p>
                <p className="font-body text-body-md text-cocoa">
                  {ui.t("بسكوت مكرمل")}
                </p>
              </div>
            </button>
            <button
              type="button"
              className="bg-pure-white rounded-3xl p-4 border border-deep-teal/15 flex items-center gap-4 text-right active:scale-95 transition-transform duration-tap-feedback"
              data-action="product:oreo"
              onClick={() => ui.action("product:oreo")}
            >
              <img
                src="/images/oreo.png"
                alt={ui.t("قالب الأوريو")}
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
              />
              <div>
                <p className="font-title text-title-md text-dark-teal">
                  {ui.t("قالب الأوريو")}
                </p>
                <p className="font-body text-body-md text-cocoa">
                  {ui.t("كريمة وكاكاو")}
                </p>
              </div>
            </button>
            <button
              type="button"
              className="bg-pure-white rounded-3xl p-4 border border-deep-teal/15 flex items-center gap-4 text-right active:scale-95 transition-transform duration-tap-feedback"
              data-action="product:coconut"
              onClick={() => ui.action("product:coconut")}
            >
              <img
                src="/images/coconut.png"
                alt={ui.t("قالب رافاييلو")}
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
              />
              <div>
                <p className="font-title text-title-md text-dark-teal">
                  {ui.t("قالب رافاييلو")}
                </p>
                <p className="font-body text-body-md text-cocoa">
                  {ui.t("جوز الهند الأبيض")}
                </p>
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
