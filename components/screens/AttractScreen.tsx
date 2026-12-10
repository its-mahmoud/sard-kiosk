import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied screen_01_attract_mode design. */
export default function AttractScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-dark-teal flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="attract"
      role="button"
      tabIndex={0}
      aria-label={ui.t("المس الشاشة لتبدأ")}
      data-action="go:home"
      onClick={() => ui.action("go:home")}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ui.action("go:home");
        }
      }}
    >
      <div className="h-1 w-full tatreez-border"></div>
      <header className="px-12 pt-10 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-pure-white border-2 border-gold flex items-center justify-center p-2.5">
            <img
              src="/images/c2bbff40b451.png"
              alt={ui.t("شعار سارد للشوكولاتة")}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-headline text-headline-md text-pure-white leading-none">
              {ui.t("سارد للشوكولاتة")}
            </p>
            <p className="font-label text-label-lg text-gold mt-2">
              {ui.t("SARD CHOCOLATE • صناعة فلسطينية فاخرة")}
            </p>
          </div>
        </div>
        <span className="px-5 py-2 rounded-full bg-deep-teal border border-gold/60 font-label text-label-lg text-ivory">
          {ui.t("تجربة تفاعلية")}
        </span>
      </header>
      <main className="flex-1 px-12 py-6 flex flex-col justify-between gap-8">
        <section className="grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-8 rounded-3xl overflow-hidden border-2 border-gold relative bg-deep-teal min-h-[760px]">
            <img
              src="/images/layers.png"
              alt={ui.t("طبقات شوكولاتة سارد الفاخرة")}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 right-6 left-6 rounded-2xl bg-dark-teal border border-gold/60 px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-headline text-title-lg text-gold">
                  {ui.t("تشكيلة سارد المميزة")}
                </p>
                <p className="font-body text-body-md text-ivory mt-0.5">
                  {ui.t("نكهات شرقية أصيلة بلمسة عصرية")}
                </p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-gold text-dark-teal font-label text-label-sm">
                {ui.t("٦ نكهات فاخرة")}
              </span>
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-6">
            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-turquoise/60 bg-ivory relative">
              <img
                src="/images/eb79f2917925.png"
                alt={ui.t("علبة سارد الفيروزية الفاخرة")}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 left-4 rounded-xl bg-dark-teal px-4 py-2.5 border border-gold/40">
                <p className="font-label text-label-sm text-pure-white">
                  {ui.t("علبة الهدايا الفيروزية")}
                </p>
              </div>
            </div>
            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-gold/60 bg-ivory relative">
              <img
                src="/images/kunafa.png"
                alt={ui.t("كنافة بالفستق الحلبي والشوكولاتة")}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 left-4 rounded-xl bg-dark-teal px-4 py-2.5 border border-gold/40">
                <p className="font-label text-label-sm text-pure-white">
                  {ui.t("كنافة بالفستق الحلبي")}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="text-center flex flex-col items-center gap-4 px-4">
          <div className="flex items-center gap-4">
            <span className="w-12 h-1 bg-gold rounded-full"></span>
            <span className="font-headline text-headline-md text-gold">
              {ui.t("اكتشف عالم سارد")}
            </span>
            <span className="w-12 h-1 bg-gold rounded-full"></span>
          </div>
          <h1 className="font-display text-display-lg text-pure-white text-balance">
            {ui.t("كل قضمة بتحكي حكاية")}
          </h1>
        </section>
        <section className="rounded-3xl bg-ivory text-dark-teal border-2 border-gold p-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-deep-teal text-pure-white flex items-center justify-center shrink-0">
              <Icon name="auto_awesome" className="text-headline-md" />
            </div>
            <div>
              <h2 className="font-headline text-headline-md text-dark-teal">
                {ui.t("شوكولاتة تشبه ذوقك")}
              </h2>
              <p className="font-body text-body-lg text-cocoa mt-1">
                {ui.t(
                  "تعرّف على النكهات الأقرب لذوقك والعب لتجربة تفاعلية مميزة.",
                )}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-dark-teal text-pure-white px-7 py-5 border-2 border-gold text-center shrink-0">
            <span className="font-label text-label-sm text-ivory block">
              {ui.t("اربح فوراً")}
            </span>
            <span className="font-display text-headline-lg text-gold tabular-nums leading-none mt-1 block">
              {ui.t("٢٠٪ خصم")}
            </span>
          </div>
        </section>
        <section className="pb-4">
          <span className="cta-pulse h-24 w-full rounded-full bg-gold text-dark-teal border-4 border-pure-white font-label text-headline-md inline-flex items-center justify-center gap-5 active:scale-95 transition-transform duration-tap-feedback">
            <Icon name="touch_app" className="text-headline-lg" />
            <span>{ui.t("المس الشاشة لتبدأ")}</span>
          </span>
        </section>
      </main>
      <div className="h-1 w-full tatreez-border"></div>
    </div>
  );
}
