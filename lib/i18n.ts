import translations from "@/data/translations.json";
import type { Lang } from "./types";
const dictionary = translations as Record<string, { en: string; es: string }>;
export function translate(text: string, lang: Lang) {
  return lang === "ar" ? text : (dictionary[text]?.[lang] ?? text);
}
export function number(value: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : lang).format(value);
}
