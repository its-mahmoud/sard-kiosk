"use client";
import { useState } from "react";
import type { CouponView } from "@/lib/types";
const errors: Record<string, string> = {
  CASHIER_NOT_CONFIGURED:
    "اضبط SARD_CASHIER_PIN في إعدادات الخادم لتفعيل صفحة الكاشير.",
  STORE_NOT_CONFIGURED: "يلزم ربط مخزن القسائم قبل الاستخدام.",
  INVALID_PIN: "رمز الدخول غير صحيح.",
  NOT_FOUND: "لم نعثر على قسيمة بهذا الرقم أو الرمز.",
  REDEEMED: "القسيمة مستخدمة مسبقاً.",
  EXPIRED: "انتهت صلاحية القسيمة.",
  RATE_LIMITED: "محاولات كثيرة. حاول بعد خمس دقائق.",
};
export default function Cashier() {
  const [pin, setPin] = useState("");
  const [query, setQuery] = useState("");
  const [coupon, setCoupon] = useState<CouponView | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(action: "lookup" | "redeem") {
    if (busy) return;
    setBusy(true);
    setError("");
    if (action === "lookup") setCoupon(null);
    try {
      const response = await fetch("/api/cashier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          query: action === "redeem" ? coupon?.code : query,
          action,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setCoupon(data.coupon);
    } catch (e) {
      setError(
        errors[(e as Error).message] || "تعذّر الاتصال بالخادم أو حفظ البيانات.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="max-w-2xl mx-auto min-h-screen px-6 py-16">
      <div className="tatreez-border h-1 mb-10" />
      <img
        src="/images/c2bbff40b451.png"
        alt="سارد"
        className="w-20 h-20 object-contain mb-6"
      />
      <h1 className="text-headline-lg">قسائم سارد — الكاشير</h1>
      <p className="text-body-lg text-cocoa mt-4 mb-8">
        تحقق من القسيمة ثم أكّد استخدامها بعد تطبيق الخصم على الفاتورة.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit("lookup");
        }}
        className="bg-white border border-gold rounded-3xl p-8 flex flex-col gap-5"
      >
        <label htmlFor="pin">رمز دخول الكاشير</label>
        <input
          id="pin"
          type="password"
          required
          minLength={6}
          value={pin}
          autoComplete="off"
          onChange={(e) => {
            setPin(e.target.value);
            setCoupon(null);
          }}
          className="border border-deep-teal/30 rounded-xl p-4"
        />
        <label htmlFor="query">رقم الهاتف أو رمز القسيمة</label>
        <input
          id="query"
          required
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCoupon(null);
          }}
          autoComplete="off"
          dir="ltr"
          className="border border-deep-teal/30 rounded-xl p-4"
        />
        <button type="submit" disabled={busy} className="primary-button">
          {busy ? "جاري التحقق…" : "تحقق من القسيمة"}
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-6 text-seasonal-red">
          {error}
        </p>
      )}
      {coupon && (
        <section className="mt-8 bg-dark-teal text-white rounded-3xl p-8">
          <h2 className="text-headline-md text-gold">خصم {coupon.discount}%</h2>
          <p className="text-title-md my-4" dir="ltr">
            {coupon.code}
          </p>
          <p dir="ltr">{coupon.maskedPhone}</p>
          <p className="my-4">
            الصلاحية:{" "}
            {new Date(coupon.expiresAt).toLocaleString("ar-PS", {
              timeZone: "Asia/Jerusalem",
            })}
          </p>
          <p className="text-title-md">
            {coupon.redeemedAt
              ? "مستخدمة"
              : new Date(coupon.expiresAt).getTime() < Date.now()
                ? "منتهية"
                : "صالحة للاستخدام"}
          </p>
          <button
            type="button"
            disabled={
              busy ||
              !!coupon.redeemedAt ||
              new Date(coupon.expiresAt).getTime() < Date.now()
            }
            className="secondary-button mt-6 w-full"
            onClick={() => void submit("redeem")}
          >
            تم تطبيق الخصم — تأكيد الاستخدام
          </button>
        </section>
      )}
      <button
        type="button"
        className="secondary-button mt-8"
        onClick={() => {
          setPin("");
          setQuery("");
          setCoupon(null);
          setError("");
        }}
      >
        قفل الصفحة ومسح البيانات
      </button>
    </main>
  );
}
