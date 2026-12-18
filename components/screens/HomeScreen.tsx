import { Icon } from "../Icon";
import type { ScreenUI } from "../../lib/types";

/** Layout adapted from the supplied concept_editorial_boutique design. */
export default function HomeScreen({ ui }: { ui: ScreenUI }) {
  return (
    <div
      className="min-h-[1024px] w-full max-w-[1080px] mx-auto bg-ivory flex flex-col justify-between relative overflow-hidden reference-screen"
      data-screen="home"
    >
      <div className="h-1 w-full tatreez-border opacity-80"></div>
      <header className="px-12 pt-8 pb-6 flex items-center justify-between border-b border-deep-teal/10 bg-pure-white/80">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-pure-white border border-gold/40 flex items-center justify-center p-2.5 shadow-sm">
            <img
              src="/images/c2bbff40b451.png"
              alt={ui.t("شعار سارد للشوكولاتة")}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-editorial text-3xl font-bold text-dark-teal leading-none tracking-tight">
              {ui.t("سارد للشوكولاتة")}
            </p>
            <p className="text-sm text-deep-teal font-medium mt-1.5 tracking-wide">
              {ui.t("صناعة فلسطينية فاخرة • كل قضمة بتحكي حكاية")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="h-14 px-6 rounded-full border border-deep-teal/20 bg-pure-white text-deep-teal font-semibold text-lg flex items-center gap-2.5 active:scale-95 transition-transform"
            data-action="go:story"
            onClick={() => ui.action("go:story")}
          >
            <Icon name="auto_stories" className="text-cocoa text-2xl" />
            <span>{ui.t("قصتنا")}</span>
          </button>
          <div
            className="h-14 p-1.5 rounded-full bg-ivory-warm border border-deep-teal/15 flex items-center gap-1"
            role="group"
            aria-label={ui.t("تبديل اللغة")}
          >
            <button
              type="button"
              id="btn-ar"
              className={ui.chipClass(
                "lang:ar",
                "h-full px-5 rounded-full bg-deep-teal text-pure-white font-bold text-base transition-colors",
              )}
              data-action="lang:ar"
              onClick={() => ui.action("lang:ar")}
              aria-pressed={ui.selected("lang:ar")}
            >
              {ui.t("عربي")}
            </button>
            <button
              type="button"
              id="btn-en"
              className={ui.chipClass(
                "lang:en",
                "h-full px-4 rounded-full text-dark-teal font-semibold text-base transition-colors",
              )}
              data-action="lang:en"
              onClick={() => ui.action("lang:en")}
              aria-pressed={ui.selected("lang:en")}
            >
              {ui.t("EN")}
            </button>
            <button
              type="button"
              id="btn-es"
              className={ui.chipClass(
                "lang:es",
                "h-full px-4 rounded-full text-dark-teal font-semibold text-base transition-colors",
              )}
              data-action="lang:es"
              onClick={() => ui.action("lang:es")}
              aria-pressed={ui.selected("lang:es")}
            >
              {ui.t("ES")}
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 px-12 py-8 flex flex-col gap-8">
        <section className="grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-7 bg-pure-white rounded-3xl p-10 border border-gold/40 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-1 bg-gold"></span>
              <span className="text-cocoa font-bold text-base tracking-wider">
                {ui.t("تشكيلة ٦ نكهات المميزة")}
              </span>
            </div>
            <div className="my-6">
              <h1
                id="hero-title"
                className="font-editorial text-[64px] leading-tight font-bold text-dark-teal text-balance"
              >
                {ui.t("كل قضمة")}
                <br />
                <span className="text-deep-teal">{ui.t("بتحكي حكاية")}</span>
              </h1>
              <p
                id="hero-sub"
                className="text-2xl text-cocoa leading-relaxed mt-5 max-w-[34ch] text-pretty"
              >
                {ui.t(
                  "شوكولاتة فلسطينية فاخرة تمزج دفء الكنافة والفستق الحلبي مع لمسة عصرية في كل قطعة.",
                )}
              </p>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-ivory-warm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-pistachio"></span>
                  <span className="text-sm font-semibold text-cocoa">
                    {ui.t("بقلاوة وفستق")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-caramel"></span>
                  <span className="text-sm font-semibold text-cocoa">
                    {ui.t("كراميل وبسكوت")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-cocoa"></span>
                  <span className="text-sm font-semibold text-cocoa">
                    {ui.t("جندويا وبندق")}
                  </span>
                </div>
              </div>
              <span className="text-sm font-bold text-deep-teal">
                {ui.t("اكتشف بدون طلب مسبق")}
              </span>
            </div>
          </div>
          <div className="col-span-5 relative rounded-3xl overflow-hidden bg-turquoise-soft border border-turquoise/30 min-h-[470px]">
            <img
              src="/images/gift-box.png"
              alt={ui.t("علبة سارد الفيروزية بست نكهات")}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-dark-teal/95 text-pure-white">
              <p className="text-xs font-semibold text-gold tracking-wider">
                {ui.t("الإصدار الأيقوني")}
              </p>
              <p className="text-2xl font-bold mt-1">
                {ui.t("صندوق سارد الفيروزي")}
              </p>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-12 gap-7 items-stretch">
          <button
            type="button"
            className="col-span-7 text-right group rounded-3xl bg-deep-teal text-pure-white p-9 flex flex-col justify-between relative overflow-hidden min-h-[430px] active:scale-[0.99] transition-transform"
            data-action="go:taste"
            onClick={() => ui.action("go:taste")}
          >
            <div className="flex items-start justify-between gap-6 relative z-10">
              <div className="max-w-[330px]">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-dark-teal text-sm font-bold mb-5">
                  <Icon name="auto_awesome" className="text-lg" />
                  <span>{ui.t("تجربة تفاعلية في ٣٠ ثانية")}</span>
                </div>
                <h2 className="font-editorial text-5xl font-bold leading-tight text-balance">
                  {ui.t("اكتشف ذوقك")}
                </h2>
                <p className="text-xl text-pure-white mt-3 leading-relaxed text-pretty">
                  {ui.t(
                    "أجب عن ٣ أسئلة سريعة لنرشح لك النكهات والهدايا التي تشبه شخصيتك.",
                  )}
                </p>
              </div>
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gold/70 shrink-0 shadow-xl">
                <img
                  src="/images/pistachio.png"
                  alt={ui.t("شوكولاتة محشوة بالفستق والكريمة الداكنة")}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-pure-white/20 relative z-10 mt-6">
              <span className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-turquoise text-dark-teal font-extrabold text-xl">
                <span>{ui.t("ابدأ رحلة الذوق")}</span>
                <Icon name="arrow_back" className="text-2xl" />
              </span>
              <span className="text-base text-ivory font-medium">
                {ui.t("داكنة • حليب • بيضاء")}
              </span>
            </div>
          </button>
          <button
            type="button"
            className="col-span-5 text-right rounded-3xl bg-pure-white border-2 border-turquoise/40 p-8 flex flex-col justify-between min-h-[430px] active:scale-[0.99] transition-transform"
            data-action="go:collections"
            onClick={() => ui.action("go:collections")}
          >
            <div>
              <div className="w-full h-44 rounded-2xl overflow-hidden mb-6 bg-ivory-warm">
                <img
                  src="/images/31ab7d9e320f.png"
                  alt={ui.t("تشكيلة شوكولاتة سارد بالمكسرات والفواكه")}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="font-editorial text-4xl font-bold text-dark-teal">
                {ui.t("اكتشف منتجاتنا")}
              </h2>
              <p className="text-lg text-cocoa mt-2 leading-relaxed">
                {ui.t(
                  "تصفّح الألواح، التمور المغطاة، وعلب الهدايا الفاخرة بتفاصيلها الكاملة.",
                )}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-ivory-warm">
              <span className="text-deep-teal font-extrabold text-xl inline-flex items-center gap-2">
                <span>{ui.t("استعرض الكتالوج")}</span>
                <Icon name="arrow_back" className="text-2xl" />
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-turquoise-soft text-deep-teal text-sm font-bold">
                {ui.t("٦ فئات")}
              </span>
            </div>
          </button>
        </section>
        <section className="rounded-3xl bg-dark-teal text-pure-white p-9 border-2 border-gold/60 grid grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="col-span-7 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-gold text-dark-teal font-extrabold text-sm tracking-wide">
                {ui.t("مكافأة فورية")}
              </span>
              <span className="text-turquoise font-bold text-lg">
                {ui.t("لعبة SARD Match")}
              </span>
            </div>
            <h2 className="font-editorial text-5xl font-bold leading-tight">
              {ui.t("العب واربح")}{" "}
              <span className="text-gold">{ui.t("خصم ٢٠٪")}</span>
            </h2>
            <p className="text-xl text-ivory leading-relaxed max-w-[40ch]">
              {ui.demo
                ? ui.t(
                    "طابق الشوكولاتة خلال ٤٥ ثانية وجرّب قسيمة الخصم دون صرفها.",
                  )
                : ui.t(
                    "طابق قطع شوكولاتة سارد قبل انتهاء الوقت واحصل على قسيمة خصم فورية تستخدمها عند الكاشير.",
                  )}
            </p>
            <div className="pt-3">
              <button
                type="button"
                className="h-16 px-9 rounded-2xl bg-gold text-dark-teal font-extrabold text-2xl inline-flex items-center gap-3 active:scale-95 transition-transform"
                data-action="go:game-intro"
                onClick={() => ui.action("go:game-intro")}
              >
                <Icon name="extension" className="text-3xl" />
                <span>{ui.t("العب الآن")}</span>
              </button>
            </div>
          </div>
          <div className="col-span-5 grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-2xl bg-deep-teal border-2 border-gold/60 flex flex-col items-center justify-center p-4">
              <img
                src="/images/c2bbff40b451.png"
                alt={ui.t("بطاقة سارد")}
                className="w-16 h-16 object-contain brightness-0 invert opacity-90"
              />
              <span className="text-xs text-ivory font-bold mt-2">
                {ui.t("اقلب البطاقة")}
              </span>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-turquoise">
              <img
                src="/images/lotus.png"
                alt={ui.t("حشوة اللوتس")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-turquoise">
              <img
                src="/images/layers.png"
                alt={ui.t("طبقات الشوكولاتة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-2xl bg-turquoise text-dark-teal flex flex-col items-center justify-center p-4">
              <span className="font-editorial text-4xl font-bold tabular-nums">
                {ui.t("٢٠٪")}
              </span>
              <span className="text-sm font-extrabold mt-1">
                {ui.t("خصم فوري")}
              </span>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-8 rounded-3xl bg-pure-white border border-deep-teal/15 p-5 flex items-center gap-6">
            <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
              <img
                src="/images/seasonal.png"
                alt={ui.t("مجموعة هدايا الموسم الفاخرة")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-seasonal-red/10 text-seasonal-red text-xs font-bold mb-2">
                <span className="w-2 h-2 rounded-full bg-seasonal-red"></span>{" "}
                {ui.t("إصدار موسمي محدود")}
              </span>
              <h3 className="text-2xl font-bold text-dark-teal">
                {ui.t("صواني الهدايا والضيافة الفاخرة")}
              </h3>
              <p className="text-base text-cocoa mt-1">
                {ui.t(
                  "تنسيقات جاهزة للأعياد والمناسبات الخاصة بتغليف سارد المميز.",
                )}
              </p>
            </div>
            <button
              type="button"
              className="h-14 px-5 rounded-xl bg-ivory-warm text-deep-teal font-bold text-base shrink-0"
              data-action="seasonal"
              onClick={() => ui.action("seasonal")}
            >
              {ui.t("استعراض")}
            </button>
          </div>
          <div className="col-span-4 rounded-3xl bg-turquoise-soft border border-turquoise/40 p-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-deep-teal mb-2">
              <Icon name="storefront" className="text-2xl" />
              <span className="font-bold text-lg">{ui.t("كيف تطلب؟")}</span>
            </div>
            <p className="text-base text-dark-teal leading-snug">
              {ui.t("استكشف نكهاتك هنا، ثم اطلبها مباشرة من الكاشير.")}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
