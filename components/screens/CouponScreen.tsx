import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_16_digital_coupon design. */
export default function CouponScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="coupon"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-pure-white border border-gold/40 flex items-center justify-center p-2">
            <img
              src="/images/c2bbff40b451.png"
              alt={ui.t("شعار سارد")}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-headline text-title-lg text-dark-teal leading-none">
              {ui.t("سارد للشوكولاتة")}
            </p>
            <p className="font-label text-label-sm text-deep-teal mt-1">
              {ui.t("القسيمة الرقمية")}
            </p>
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
      <main className="flex-1 px-12 py-10 flex flex-col justify-between gap-8">
        <section className="text-center flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-turquoise-soft text-deep-teal font-label text-label-lg">
            <Icon name="check_circle" className="text-title-md" />
            <span>
              {ui.demo ? ui.t("معاينة القسيمة") : ui.t("تم تفعيل قسيمتك بنجاح")}
            </span>
          </span>
          <h1 className="font-display text-display-lg text-dark-teal text-balance">
            {ui.demo ? ui.t("قسيمة تجريبية") : ui.t("خصمك صار جاهز")}
          </h1>
          <p className="font-body text-title-lg text-cocoa">
            {ui.demo
              ? ui.t("نسخة تجريبية • القسيمة غير قابلة للصرف")
              : ui.t("احكي رقم هاتفك للكاشير واستمتع بخصمك.")}
          </p>
        </section>
        <section className="rounded-3xl bg-dark-teal text-pure-white border-4 border-gold overflow-hidden">
          <div className="bg-turquoise text-dark-teal px-10 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/c2bbff40b451.png"
                alt={ui.t("شعار سارد")}
                className="w-10 h-10 object-contain brightness-0"
              />
              <span className="font-headline text-title-lg">
                {ui.t("SARD CHOCOLATE")}
              </span>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-dark-teal text-pure-white font-label text-label-sm">
              {ui.demo ? ui.t("قسيمة تجريبية") : ui.t("متاح للاستخدام اليوم")}
            </span>
          </div>
          <div className="p-12 flex flex-col items-center text-center gap-8">
            <div className="flex flex-col items-center">
              <span className="font-label text-label-lg text-ivory">
                {ui.t("قيمة الخصم الحصري")}
              </span>
              <span className="font-display text-display-lg text-gold tabular-nums mt-2">
                {ui.t("٢٠٪ خصم")}
              </span>
            </div>
            <div className="w-full grid grid-cols-2 gap-6 pt-6 border-t border-pure-white/20">
              <div className="rounded-2xl bg-deep-teal p-6 border border-gold/40">
                <span className="font-label text-label-sm text-ivory">
                  {ui.t("رمز القسيمة")}
                </span>
                <p
                  className="font-title text-headline-md text-pure-white mt-2 tabular-nums"
                  dir="ltr"
                >
                  {ui.value("coupon-code")}
                </p>
              </div>
              <div className="rounded-2xl bg-deep-teal p-6 border border-turquoise/40">
                <span className="font-label text-label-sm text-ivory">
                  {ui.t("رقم الهاتف المسجّل")}
                </span>
                <p
                  className="font-title text-headline-md text-pure-white mt-2 tabular-nums"
                  dir="ltr"
                >
                  {ui.value("coupon-phone")}
                </p>
              </div>
            </div>
            {!ui.demo && (
              <div className="w-full rounded-2xl bg-pure-white/10 p-6 flex items-center gap-4 text-right">
                <Icon
                  name="point_of_sale"
                  className="text-headline-md text-gold shrink-0"
                />
                <p className="font-body text-body-lg text-ivory">
                  {ui.t("عند الدفع، اذكر رقم هاتفك أو رمز القسيمة")}{" "}
                  <span className="font-bold text-pure-white" dir="ltr">
                    {ui.value("coupon-code")}
                  </span>{" "}
                  {ui.t("للكاشير لتطبيق الخصم فوراً.")}
                </p>
              </div>
            )}
          </div>
        </section>
        <section className="flex flex-col items-center gap-4 pb-2">
          <div className="flex items-center gap-2 text-cocoa font-body text-body-md">
            <Icon name="shield" className="text-title-md text-deep-teal" />
            <span>
              {ui.t(
                "سيتم مسح بياناتك تلقائياً من هذه الشاشة فور إنهاء التجربة حفاظاً على خصوصيتك.",
              )}
            </span>
          </div>
          <button
            type="button"
            className="h-20 w-full rounded-3xl bg-deep-teal text-pure-white font-label text-headline-md inline-flex items-center justify-center gap-4 active:scale-[0.99] transition-transform duration-tap-feedback"
            data-action="finish"
            onClick={() => ui.action("finish")}
          >
            <Icon name="done_all" className="text-headline-md" />
            <span>{ui.t("إنهاء التجربة")}</span>
          </button>
        </section>
      </main>
    </div>
  );
}
