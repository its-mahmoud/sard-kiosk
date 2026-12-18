import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_15_claim_reward design. */
export default function ClaimScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="claim"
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
            {ui.t("تسجيل الجائزة")}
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
      <main className="flex-1 px-12 py-8 flex flex-col justify-between gap-6">
        <section className="rounded-3xl bg-deep-teal text-pure-white p-8 flex items-center justify-between gap-6 border border-gold/50">
          <div>
            <h1 className="font-display text-headline-lg text-pure-white">
              {ui.demo ? ui.t("قسيمة تجريبية") : ui.t("خصمك جاهز!")}
            </h1>
            <p className="font-body text-body-lg text-ivory mt-1">
              {ui.demo
                ? ui.t("استخدم بيانات تجريبية. لن تُرسل إلى الخادم.")
                : ui.t("سجّل اسمك ورقم هاتفك، واستخدم خصمك عند الكاشير.")}
            </p>
          </div>
          <div className="px-7 py-4 rounded-2xl bg-gold text-dark-teal text-center shrink-0">
            <span className="font-display text-headline-lg tabular-nums leading-none">
              {ui.t("٢٠٪")}
            </span>
            <p className="font-label text-label-sm mt-1">{ui.t("خصم فوري")}</p>
          </div>
        </section>
        <section className="bg-pure-white rounded-3xl border border-gold/40 p-8 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="customer-name"
                className="font-label text-label-lg text-dark-teal"
              >
                {ui.t("الاسم الكامل")}
              </label>
              <input
                id="customer-name"
                type="text"
                className="h-16 px-5 rounded-2xl bg-ivory border-2 border-deep-teal text-dark-teal font-title text-title-md focus-visible:ring-2 focus-visible:ring-deep-teal"
                {...ui.input("name")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="customer-phone"
                className="font-label text-label-lg text-dark-teal"
              >
                {ui.t("رقم الهاتف")}
              </label>
              <input
                id="customer-phone"
                type="tel"
                dir="ltr"
                className="h-16 px-5 rounded-2xl bg-ivory border-2 border-deep-teal/25 text-dark-teal font-title text-title-md text-right tabular-nums focus-visible:ring-2 focus-visible:ring-deep-teal"
                {...ui.input("phone")}
              />
            </div>
          </div>
          <div className="flex items-center justify-between gap-6 pt-2 border-t border-ivory-warm">
            <div className="flex items-center gap-2.5 text-cocoa">
              <Icon name="lock" className="text-title-md text-deep-teal" />
              <span className="font-body text-body-md">
                {ui.demo
                  ? ui.t("نسخة تجريبية • القسيمة غير قابلة للصرف")
                  : ui.t(
                      "نستخدم رقمك للتحقق من الخصم عند الكاشير فقط، ونمسح بياناتك من الشاشة بعد إنهاء التجربة.",
                    )}
              </span>
            </div>
          </div>
          {!ui.demo && (
            <label className="flex items-center gap-3 cursor-pointer pt-1">
              <input
                type="checkbox"
                className="w-6 h-6 rounded-sm border-deep-teal/40 text-deep-teal focus:ring-0"
                {...ui.input("consent")}
              />
              <span className="font-body text-body-md text-dark-teal">
                {ui.t(
                  "أوافق اختيارياً على استلام عروض سارد الموسمية عبر الرسائل",
                )}
              </span>
            </label>
          )}
        </section>
        {ui.slot("keyboard")}
        <button
          type="button"
          className="h-20 w-full rounded-3xl bg-deep-teal text-pure-white font-label text-headline-md inline-flex items-center justify-center gap-4 active:scale-[0.99] transition-transform duration-tap-feedback"
          data-action="claim"
          onClick={() => ui.action("claim")}
          disabled={ui.disabled("claim")}
        >
          <Icon name="verified" className="text-headline-md" />
          <span>{ui.demo ? ui.t("معاينة القسيمة") : ui.t("استلم الخصم")}</span>
        </button>
      </main>
    </div>
  );
}
