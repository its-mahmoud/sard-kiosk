import type { InputHTMLAttributes, ReactNode } from "react";
export type Lang = "ar" | "en" | "es";
export type Screen =
  | "attract"
  | "home"
  | "collections"
  | "details"
  | "taste"
  | "types"
  | "flavors"
  | "occasion"
  | "recommendations"
  | "story"
  | "game-intro"
  | "game"
  | "victory"
  | "game-over"
  | "claim"
  | "coupon";
export type Preferences = {
  types: string[];
  flavors: string[];
  occasion: string;
};
export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  types: string[];
  flavors: string[];
  occasions: string[];
  profile: string;
  ingredients: string;
  allergens: string;
  image: string;
  imageStatus: "original" | "collection-placeholder";
};
export interface ScreenUI {
  demo: boolean;
  t: (text: string) => string;
  action: (action: string) => void;
  slot: (slot: string) => ReactNode;
  value: (key: string) => ReactNode;
  image: (key: string) => string;
  category: string;
  selected: (action: string) => boolean;
  disabled: (action: string) => boolean;
  choiceClass: (action: string, classes: string) => string;
  chipClass: (action: string, classes: string) => string;
  input: (field: string) => InputHTMLAttributes<HTMLInputElement>;
}
export type GameView = {
  id: string;
  deadline: number;
  remainingMs: number;
  status: "playing" | "won" | "lost";
  matched: number[];
  visible: Record<number, string>;
  moves: number;
  unlockAt: number;
};
export type CouponView = {
  code: string;
  maskedPhone: string;
  discount: number;
  expiresAt: string;
  redeemedAt: string | null;
};
