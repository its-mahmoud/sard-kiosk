"use client";
import type { Lang } from "@/lib/types";
export function Keyboard({
  field,
  lang,
  onField,
  onKey,
  t,
}: {
  field: "name" | "phone";
  lang: Lang;
  onField: (field: "name" | "phone") => void;
  onKey: (key: string) => void;
  t: (s: string) => string;
}) {
  const letters =
    lang === "ar"
      ? "ض ص ث ق ف غ ع ه خ ح ج د ش س ي ب ل ا ت ن م ك ط ظ ز ر ذ ء ؤ ئ أ إ آ ة ى و لا".split(
          " ",
        )
      : "Q W E R T Y U I O P A S D F G H J K L Z X C V B N M".split(" ");
  const keys =
    field === "phone"
      ? ["1", "2", "3", "4", "5", "6", "7", "8", "9", "+", "0", "مسح"]
      : letters;
  return (
    <section className="keypad">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <h2 className="text-title-md">{t("لوحة المفاتيح اللمسية")}</h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-pressed={field === "name"}
            className={field === "name" ? "primary-button" : "secondary-button"}
            onClick={() => onField("name")}
          >
            {t(lang === "ar" ? "حروف عربية" : "حروف لاتينية")}
          </button>
          <button
            type="button"
            aria-pressed={field === "phone"}
            className={
              field === "phone" ? "primary-button" : "secondary-button"
            }
            onClick={() => onField("phone")}
          >
            {t("أرقام الهاتف")}
          </button>
        </div>
      </div>
      <div
        dir={field === "phone" || lang !== "ar" ? "ltr" : "rtl"}
        className={"key-grid " + (field === "phone" ? "numeric" : "")}
      >
        {keys.map((key) => (
          <button
            type="button"
            key={key}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onKey(key)}
          >
            {t(key)}
          </button>
        ))}
      </div>
      <div className="flex gap-3 mt-4">
        {field === "name" && (
          <>
            <button
              className="secondary-button"
              type="button"
              onClick={() => onKey("مسح")}
            >
              {t("مسح")}
            </button>
            <button
              className="secondary-button flex-1"
              type="button"
              onClick={() => onKey("مسافة")}
            >
              {t("مسافة")}
            </button>
          </>
        )}
        <button
          type="button"
          className="primary-button flex-1"
          onClick={() => (field === "name" ? onField("phone") : onKey("تم"))}
        >
          {t(field === "name" ? "التالي" : "تم")}
        </button>
      </div>
    </section>
  );
}
