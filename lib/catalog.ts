import rawProducts from "@/data/products.json";
import type { Preferences, Product } from "./types";
export const products = rawProducts as Product[];
export const labels: Record<string, string> = {
  dark: "الشوكولاتة الداكنة",
  milk: "شوكولاتة الحليب",
  white: "الشوكولاتة البيضاء",
  pistachio: "الفستق",
  caramel: "الكراميل",
  hazelnut: "البندق",
  coconut: "جوز الهند",
  cocoa: "الكاكاو",
  lotus: "اللوتس",
  oreo: "الأوريو",
  nuts: "المكسرات",
  dates: "التمر",
  self: "إلي شخصياً",
  gift: "هدية لشخص مميز",
  guests: "ضيافة",
  special: "مناسبة خاصة",
  all: "الكل",
  filled: "شوكولاتة محشوة",
  bars: "ألواح الشوكولاتة",
  gifts: "علب الهدايا",
  seasonal: "مجموعات موسمية",
};
export function recommend(prefs: Preferences) {
  return products
    .map((product) => {
      const typeMatch = product.types.some((t) => prefs.types.includes(t));
      const matchedFlavors = product.flavors.filter((f) =>
        prefs.flavors.includes(f),
      );
      const flavorFit = prefs.flavors.length
        ? matchedFlavors.length / prefs.flavors.length
        : 0;
      const occasionMatch =
        !!prefs.occasion && product.occasions.includes(prefs.occasion);
      const max =
        (prefs.types.length ? 35 : 0) +
        (prefs.flavors.length ? 50 : 0) +
        (prefs.occasion ? 15 : 0);
      const score =
        (typeMatch ? 35 : 0) + flavorFit * 50 + (occasionMatch ? 15 : 0);
      return {
        product,
        score: max ? Math.round((score / max) * 100) : 0,
        matchedFlavors,
        typeMatch,
        occasionMatch,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.product.flavors.length - b.product.flavors.length,
    );
}
export function productById(id: string) {
  return products.find((p) => p.id === id) || products[0];
}
