"use client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type InputHTMLAttributes,
  type CSSProperties,
} from "react";
import type {
  Screen,
  Lang,
  Preferences,
  ScreenUI,
  GameView,
  CouponView,
} from "@/lib/types";
import config from "@/data/config.json";
import { labels, products, productById, recommend } from "@/lib/catalog";
import { translate, number } from "@/lib/i18n";
import { createGame, flip, gameView, type GameSession } from "@/lib/game-rules";
import { maskPhone, normalizePhone, validName } from "@/lib/validation";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { Keyboard } from "./Keyboard";
import AttractScreen from "./screens/AttractScreen";
import HomeScreen from "./screens/HomeScreen";
import CollectionsScreen from "./screens/CollectionsScreen";
import DetailsScreen from "./screens/DetailsScreen";
import TasteScreen from "./screens/TasteScreen";
import TypesScreen from "./screens/TypesScreen";
import FlavorsScreen from "./screens/FlavorsScreen";
import OccasionScreen from "./screens/OccasionScreen";
import RecommendationsScreen from "./screens/RecommendationsScreen";
import StoryScreen from "./screens/StoryScreen";
import GameIntroScreen from "./screens/GameIntroScreen";
import GameScreen from "./screens/GameScreen";
import VictoryScreen from "./screens/VictoryScreen";
import GameOverScreen from "./screens/GameOverScreen";
import ClaimScreen from "./screens/ClaimScreen";
import CouponScreen from "./screens/CouponScreen";
const screens = {
  attract: AttractScreen,
  home: HomeScreen,
  collections: CollectionsScreen,
  details: DetailsScreen,
  taste: TasteScreen,
  types: TypesScreen,
  flavors: FlavorsScreen,
  occasion: OccasionScreen,
  recommendations: RecommendationsScreen,
  story: StoryScreen,
  "game-intro": GameIntroScreen,
  game: GameScreen,
  victory: VictoryScreen,
  "game-over": GameOverScreen,
  claim: ClaimScreen,
  coupon: CouponScreen,
};
const protectedScreens = new Set([
  "game",
  "victory",
  "game-over",
  "claim",
  "coupon",
]);
const errorKeys: Record<string, string> = {
  STORE_NOT_CONFIGURED: "إعدادات تخزين اللعبة غير مكتملة.",
  SERVER_ERROR: "تعذّر حفظ الجولة على الخادم. حاول مرة أخرى.",
  INVALID_NAME: "اكتب اسماً صحيحاً من حرفين على الأقل.",
  INVALID_PHONE: "اكتب رقم جوال صحيحاً: 05xxxxxxxx أو +970/+972.",
  ALREADY_CLAIMED: "تم استلام قسيمة لهذا الرقم ضمن الحملة مسبقاً.",
  WIN_REQUIRED: "أكمل اللعبة أولاً لاستلام الجائزة.",
};
const initialPreferences: Preferences = {
  types: [],
  flavors: [],
  occasion: "",
};
type ResultOutcome = "won" | "lost";
const RESULT_SWAP_MS = 1050;
const RESULT_FINISH_MS = 2050;

/** Deterministic particles: no random render values, canvas, or extra packages. */
function ResultConfetti({ burst = false }: { burst?: boolean }) {
  return (
    <div
      className={"result-confetti " + (burst ? "result-confetti--burst" : "")}
      aria-hidden="true"
    >
      {Array.from({ length: burst ? 36 : 54 }, (_, i) => (
        <i
          key={i}
          className="result-confetti__piece"
          style={
            {
              "--x": `${(i * 37 + 7) % 100}%`,
              "--drift": `${((i * 53) % 220) - 110}px`,
              "--delay": `${(i % 9) * 65}ms`,
              "--fall-time": `${1900 + (i % 7) * 170}ms`,
              "--spin": `${(i % 2 ? 1 : -1) * (280 + (i % 5) * 100)}deg`,
              "--color": ["#C9A35D", "#40BEC2", "#FFF8EF", "#A9BA79"][i % 4],
              "--size": `${7 + (i % 4) * 3}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function Kiosk({ demo }: { demo: boolean }) {
  // Preview rounds never touch the server or authorize a real reward.
  const preview = useRef<GameSession | null>(null);
  const clearRound = useCallback(() => {
    preview.current = null;
    if (!demo) void fetch("/api/game", { method: "DELETE" }).catch(() => {});
  }, [demo]);
  const [screen, setScreen] = useState<Screen>("attract");
  const [lang, setLang] = useState<Lang>("ar");
  const [category, setCategory] = useState("all");
  const [productId, setProductId] = useState("pistachio");
  const [prefs, setPrefs] = useState<Preferences>(initialPreferences);
  const [game, setGame] = useState<GameView | null>(null);
  // Retain only faces already revealed by the server, so they stay visible
  // on the reverse side while a mismatched card rotates closed.
  const revealedFaces = useRef<Record<number, string>>({});
  const [resultTransition, setResultTransition] =
    useState<ResultOutcome | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const resultTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const resultLock = useRef<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const stage = stageRef.current!;
    const update = () => {
      const ratio = Math.min(1, stage.clientWidth / 1080);
      stage.style.setProperty("--kiosk-scale", String(ratio || 1));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);
  const resultOverlayRef = useRef<HTMLDivElement>(null);
  const [remaining, setRemaining] = useState(config.gameSeconds);
  const [coupon, setCoupon] = useState<CouponView | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [field, setField] = useState<"name" | "phone">("name");
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState<"cashier" | "exit" | "restart" | null>(
    null,
  );
  const [cashierProduct, setCashierProduct] = useState("pistachio");
  const [idleCountdown, setIdleCountdown] = useState<number | null>(null);
  const epoch = useRef(0);
  const activeScreen = useRef<Screen>("attract");
  const lastActivity = useRef(Date.now());
  const navigation = useRef<Array<{ screen: Screen; productId: string }>>([]);
  const clientDeadline = useRef(0);
  const timerCheck = useRef(false);
  const lastId = useRef("");
  const t = (text: string) => translate(text, lang);
  const ranked = recommend(prefs);
  const product = productById(productId);
  const best = ranked[0];
  const cancelResultTransition = useCallback(() => {
    resultTimers.current.forEach(clearTimeout);
    resultTimers.current = [];
    resultLock.current = null;
    setResultTransition(null);
  }, []);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      resultTimers.current.forEach(clearTimeout);
    };
  }, []);
  const navigate = useCallback(
    (
      target: Screen,
      product?: string,
      replace = false,
      preserveResult = false,
    ) => {
      if (!preserveResult) cancelResultTransition();
      if (!replace)
        navigation.current.push({
          screen: activeScreen.current,
          productId: lastId.current,
        });
      activeScreen.current = target;
      setScreen(target);
      setModal(null);
      setNotice("");
      setIdleCountdown(null);
      lastActivity.current = Date.now();
      if (product) {
        setProductId(product);
        lastId.current = product;
      }
      const hash =
        "#" +
        target +
        (target === "details"
          ? "/" + (product || lastId.current || "pistachio")
          : "");
      window.history[replace ? "replaceState" : "pushState"](
        { screen: target },
        "",
        hash,
      );
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [cancelResultTransition],
  );
  const reset = useCallback(() => {
    epoch.current++;
    busyRef.current = false;
    setBusy(false);
    setPrefs({ types: [], flavors: [], occasion: "" });
    setCategory("all");
    setProductId("pistachio");
    lastId.current = "pistachio";
    setGame(null);
    revealedFaces.current = {};
    setCoupon(null);
    setName("");
    setPhone("");
    setConsent(false);
    setField("name");
    setLang("ar");
    navigation.current = [];
    navigate("attract", undefined, true);
    clearRound();
  }, [navigate, clearRound]);
  useEffect(() => {
    const [hash, id] = window.location.hash.slice(1).split("/");
    if (hash in screens && !protectedScreens.has(hash))
      navigate(hash as Screen, id, true);
    const pop = () => {
      cancelResultTransition();
      const [next, id] = window.location.hash.slice(1).split("/");
      if (next in screens && !protectedScreens.has(next)) {
        activeScreen.current = next as Screen;
        setScreen(next as Screen);
        if (id) {
          setProductId(id);
          lastId.current = id;
        }
        setModal(null);
        lastActivity.current = Date.now();
      } else reset();
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [navigate, reset, cancelResultTransition]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 6000);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const activity = () => {
      if (idleCountdown === null) lastActivity.current = Date.now();
    };
    for (const event of ["pointerdown", "keydown", "touchstart", "wheel"])
      window.addEventListener(event, activity, { passive: true });
    const timer = setInterval(() => {
      if (activeScreen.current === "attract" || activeScreen.current === "game")
        return;
      const elapsed = (Date.now() - lastActivity.current) / 1000;
      if (elapsed >= config.idleSeconds) reset();
      else if (elapsed >= config.idleSeconds - config.idleWarningSeconds)
        setIdleCountdown(Math.ceil(config.idleSeconds - elapsed));
    }, 1000);
    return () => {
      clearInterval(timer);
      for (const event of ["pointerdown", "keydown", "touchstart", "wheel"])
        window.removeEventListener(event, activity);
    };
  }, [reset, idleCountdown]);
  useEffect(() => {
    if (screen !== "coupon") return;
    const timer = setTimeout(reset, config.couponDisplaySeconds * 1000);
    return () => clearTimeout(timer);
  }, [screen, reset]);
  const applyGame = useCallback(
    (view: GameView) => {
      revealedFaces.current = { ...revealedFaces.current, ...view.visible };
      setGame(view);
      clientDeadline.current = Date.now() + view.remainingMs;
      setRemaining(Math.ceil(view.remainingMs / 1000));
      if (view.status === "playing" || resultLock.current === view.id) return;
      const destination = view.status === "won" ? "victory" : "game-over";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        navigate(destination);
        return;
      }
      // Keep the completed board on screen first, then swap under the celebration.
      resultLock.current = view.id;
      setModal(null);
      setResultTransition(view.status);
      resultTimers.current = [
        setTimeout(() => {
          if (resultLock.current === view.id)
            navigate(destination, undefined, false, true);
        }, RESULT_SWAP_MS),
        setTimeout(() => {
          if (resultLock.current !== view.id) return;
          resultLock.current = null;
          resultTimers.current = [];
          setResultTransition(null);
        }, RESULT_FINISH_MS),
      ];
    },
    [navigate],
  );
  useEffect(() => {
    // Honour an accessibility preference changed during the transition as well.
    if (reducedMotion && resultTransition) {
      navigate(resultTransition === "won" ? "victory" : "game-over");
    }
  }, [reducedMotion, resultTransition, navigate]);
  useEffect(() => {
    if (resultTransition) {
      resultOverlayRef.current?.focus({ preventScroll: true });
    } else if (screen === "victory" || screen === "game-over") {
      const heading = stageRef.current?.querySelector<HTMLHeadingElement>("h1");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    }
  }, [screen, resultTransition]);
  useEffect(() => {
    if (
      screen !== "game" ||
      !game ||
      game.status !== "playing" ||
      resultTransition
    )
      return;
    const timer = setInterval(() => {
      const seconds = Math.max(
        0,
        Math.ceil((clientDeadline.current - Date.now()) / 1000),
      );
      setRemaining(seconds);
      if (!seconds && !timerCheck.current && !busyRef.current) {
        if (preview.current) {
          applyGame(gameView(preview.current));
          return;
        }
        timerCheck.current = true;
        const generation = epoch.current;
        void fetch("/api/game")
          .then(async (r) => {
            if (!r.ok) throw new Error();
            const view = await r.json();
            if (epoch.current === generation && activeScreen.current === "game")
              applyGame(view);
          })
          .catch(() => {
            if (epoch.current !== generation || activeScreen.current !== "game")
              return;
            navigate("game-over");
            setNotice("تعذّر الاتصال بالخادم. حاول مرة أخرى.");
          })
          .finally(() => {
            timerCheck.current = false;
          });
      }
    }, 250);
    return () => clearInterval(timer);
  }, [screen, game, resultTransition, applyGame, navigate]);
  useEffect(() => {
    if (screen !== "game" || !game?.unlockAt || game.status !== "playing")
      return;
    const id = game.id;
    const timer = setTimeout(
      () =>
        setGame((current) =>
          current?.id === id
            ? {
                ...current,
                visible: Object.fromEntries(
                  Object.entries(current.visible).filter(([index]) =>
                    current.matched.includes(Number(index)),
                  ),
                ),
                unlockAt: 0,
              }
            : current,
        ),
      900,
    );
    return () => clearTimeout(timer);
  }, [screen, game?.unlockAt, game?.id, game?.status]);
  async function request<T>(url: string, body: object): Promise<T> {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "SERVER_ERROR");
    return result;
  }
  async function startGame() {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    const generation = epoch.current;
    try {
      if (demo)
        preview.current = createGame("demo-" + Date.now(), (limit) =>
          Math.floor(Math.random() * limit),
        );
      const view = preview.current
        ? gameView(preview.current)
        : await request<GameView>("/api/game", { action: "start" });
      if (generation !== epoch.current) return;
      revealedFaces.current = {};
      setGame(view);
      setCoupon(null);
      clientDeadline.current = Date.now() + view.remainingMs;
      setRemaining(config.gameSeconds);
      navigate("game");
    } catch (error) {
      setNotice(
        errorKeys[(error as Error).message] ||
          "تعذّر الاتصال بالخادم. حاول مرة أخرى.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }
  async function flipCard(index: number) {
    if (
      busyRef.current ||
      !game ||
      game.status !== "playing" ||
      game.unlockAt > Date.now() ||
      game.matched.includes(index) ||
      game.visible[index]
    )
      return;
    busyRef.current = true;
    setBusy(true);
    const generation = epoch.current;
    try {
      const view = preview.current
        ? flip(preview.current, index)
        : await request<GameView>("/api/game", { action: "flip", index });
      if (generation === epoch.current && activeScreen.current === "game")
        applyGame(view);
    } catch (error) {
      setNotice(
        errorKeys[(error as Error).message] ||
          "تعذّر الاتصال بالخادم. حاول مرة أخرى.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }
  async function claim() {
    if (busyRef.current) return;
    if (!validName(name)) {
      setNotice(errorKeys.INVALID_NAME);
      document.getElementById("customer-name")?.focus();
      return;
    }
    if (!normalizePhone(phone)) {
      setNotice(errorKeys.INVALID_PHONE);
      setField("phone");
      document.getElementById("customer-phone")?.focus();
      return;
    }
    busyRef.current = true;
    setBusy(true);
    const generation = epoch.current;
    try {
      const result: CouponView = demo
        ? {
            code: "DEMO-20",
            maskedPhone: maskPhone(normalizePhone(phone)!),
            discount: config.discountPercent,
            expiresAt: "",
            redeemedAt: null,
          }
        : await request<CouponView>("/api/coupons", {
            name,
            phone,
            consent,
          });
      if (generation !== epoch.current) return;
      setCoupon(result);
      setName("");
      setPhone("");
      setConsent(false);
      navigate("coupon");
    } catch (error) {
      setNotice(
        errorKeys[(error as Error).message] ||
          "حدث خطأ أثناء الحفظ. حاول مرة أخرى.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }
  function onField(next: "name" | "phone") {
    setField(next);
    document.getElementById("customer-" + next)?.focus({ preventScroll: true });
  }
  function key(key: string) {
    if (key === "التالي") {
      onField("phone");
      return;
    }
    if (key === "تم") {
      document.getElementById("customer-phone")?.blur();
      return;
    }
    const input = document.getElementById(
      "customer-" + field,
    ) as HTMLInputElement | null;
    const current = field === "name" ? name : phone;
    const start = input?.selectionStart ?? current.length;
    const end = input?.selectionEnd ?? current.length;
    const content = key === "مسافة" ? " " : key;
    const cut = key === "مسح";
    const from = cut && start === end ? Math.max(0, start - 1) : start;
    const next =
      current.slice(0, from) + (cut ? "" : content) + current.slice(end);
    if (next.length > (field === "name" ? 70 : 20)) return;
    (field === "name" ? setName : setPhone)(next);
    requestAnimationFrame(() => {
      input?.focus({ preventScroll: true });
      input?.setSelectionRange(
        from + (cut ? 0 : content.length),
        from + (cut ? 0 : content.length),
      );
    });
  }
  function action(action: string) {
    const [kind, ...rest] = action.split(":");
    const target = rest.join(":");
    if (kind === "lang") {
      setLang(target as Lang);
      return;
    }
    if (kind === "go") {
      if (target === "claim" && game?.status !== "won") {
        setNotice(errorKeys.WIN_REQUIRED);
        return;
      }
      if (
        target === "home" &&
        ["claim", "coupon", "victory", "game-over"].includes(screen)
      ) {
        epoch.current++;
        setName("");
        setPhone("");
        setConsent(false);
        setCoupon(null);
        setGame(null);
        revealedFaces.current = {};
        navigation.current = [];
        clearRound();
      }
      navigate(target as Screen);
      return;
    }
    if (kind === "back") {
      if (screen === "claim") {
        setName("");
        setPhone("");
        setConsent(false);
        navigate("victory", undefined, true);
        return;
      }
      const previous = navigation.current.pop();
      const target = previous?.screen;
      const safe =
        target &&
        (!protectedScreens.has(target) ||
          ((target === "victory" || target === "claim") &&
            game?.status === "won"));
      navigate(safe ? target! : "home", previous?.productId, true);
      return;
    }
    if (kind === "category") {
      setCategory(target);
      return;
    }
    if (kind === "seasonal") {
      setCategory("seasonal");
      navigate("collections");
      return;
    }
    if (kind === "product") {
      navigate("details", target);
      return;
    }
    if (kind === "type" || kind === "flavor") {
      const k = kind === "type" ? "types" : "flavors";
      setPrefs((p) => ({
        ...p,
        [k]: p[k].includes(target)
          ? p[k].filter((v) => v !== target)
          : [...p[k], target],
      }));
      return;
    }
    if (kind === "occasion") {
      setPrefs((p) => ({
        ...p,
        occasion: p.occasion === target ? "" : target,
      }));
      return;
    }
    if (kind === "next") {
      if (target === "flavors" && !prefs.types.length) {
        setNotice("اختر نوعاً واحداً على الأقل");
        return;
      }
      if (target === "occasion" && !prefs.flavors.length) {
        setNotice("اختر نكهة واحدة على الأقل");
        return;
      }
      navigate(target as Screen);
      return;
    }
    if (kind === "skip") {
      setPrefs((p) => ({ ...p, occasion: "" }));
      navigate("recommendations");
      return;
    }
    if (kind === "recommendation") {
      navigate("details", best.product.id);
      return;
    }
    if (kind === "cashier") {
      setCashierProduct(
        target === "recommendation" ? best.product.id : productId,
      );
      setModal("cashier");
      return;
    }
    if (kind === "start-game") {
      void startGame();
      return;
    }
    if (kind === "exit-game") {
      setModal("exit");
      return;
    }
    if (kind === "restart-game") {
      setModal("restart");
      return;
    }
    if (kind === "claim") {
      void claim();
      return;
    }
    if (kind === "finish") {
      reset();
      return;
    }
  }
  function selected(action: string) {
    const [kind, id] = action.split(":");
    return kind === "lang"
      ? lang === id
      : kind === "category"
        ? category === id
        : kind === "type"
          ? prefs.types.includes(id)
          : kind === "flavor"
            ? prefs.flavors.includes(id)
            : prefs.occasion === id;
  }
  const timer = "00:" + String(remaining).padStart(2, "0");
  const ui: ScreenUI = {
    demo,
    t,
    action,
    category,
    selected,
    disabled: (action) =>
      busy ||
      (action === "next:flavors" && !prefs.types.length) ||
      (action === "next:occasion" && !prefs.flavors.length),
    choiceClass: (action, classes) =>
      classes + " choice " + (selected(action) ? "is-selected" : ""),
    chipClass: (action, classes) =>
      classes + " " + (selected(action) ? "active-chip" : "inactive-chip"),
    image: (key) =>
      key.startsWith("catalog:")
        ? productById(key.split(":")[1]).image
        : key === "recommendation"
          ? best.product.image
          : product.image,
    value: (key) => {
      if (key.startsWith("catalog:")) {
        const [, id, field] = key.split(":");
        const p = productById(id);
        return field === "category"
          ? p.category
          : t(field === "name" ? p.name : p.description);
      }
      if (key.startsWith("choice:")) {
        const choice = key.slice(7);
        return selected(choice) ? (
          <>
            <Icon name="check" /> {choice.startsWith("type:") ? "" : t("مختار")}
          </>
        ) : choice.startsWith("type:") ? (
          <Icon name="add" />
        ) : (
          t("اختر")
        );
      }
      const values: Record<string, React.ReactNode> = {
        "selection-count":
          t("مختار") +
          " " +
          number(
            (screen === "types" ? prefs.types : prefs.flavors).length,
            lang,
          ),
        "product-name": t(product.name),
        "product-description": t(product.description),
        "product-category": t(labels[product.category]),
        "product-flavors": product.flavors.map((f) => t(labels[f])).join(" • "),
        "product-types": product.types.map((f) => t(labels[f])).join(" • "),
        "product-profile": t(product.profile),
        "product-ingredients": t(product.ingredients),
        "product-allergens": t(product.allergens),
        "recommendation-name": t(best.product.name),
        "recommendation-description": t(best.product.description),
        "recommendation-score":
          t("مطابقة") + " " + number(best.score, lang) + "% " + t("لذوقك"),
        timer,
        pairs:
          number((game?.matched.length || 0) / 2, lang) + "/" + number(8, lang),
        progress: ((game?.matched.length || 0) / 16) * 100 + "%",
        "remaining-pairs":
          number(8 - (game?.matched.length || 0) / 2, lang) +
          " " +
          t("أزواج متبقية"),
        "coupon-code": coupon?.code || "",
        "coupon-phone": coupon?.maskedPhone || "",
      };
      return values[key] ?? "";
    },
    input: (input): InputHTMLAttributes<HTMLInputElement> =>
      input === "consent"
        ? { checked: consent, onChange: (e) => setConsent(e.target.checked) }
        : {
            value: input === "name" ? name : phone,
            maxLength: input === "name" ? 70 : 20,
            autoComplete: "off",
            spellCheck: false,
            required: true,
            placeholder: input === "name" ? t("الاسم الكامل") : "05xxxxxxxx",
            inputMode: input === "name" ? "text" : "tel",
            onFocus: () => setField(input as "name" | "phone"),
            onChange: (e) =>
              (input === "name" ? setName : setPhone)(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                if (input === "name") onField("phone");
                else void claim();
              }
            },
          },
    slot: (slot) => {
      if (slot === "keyboard")
        return (
          <Keyboard
            field={field}
            lang={lang}
            onField={onField}
            onKey={key}
            t={t}
          />
        );
      if (slot === "preferences")
        return (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-label-sm text-cocoa">{t("اختياراتك:")}</span>
            {[
              ...prefs.types,
              ...prefs.flavors,
              ...(prefs.occasion ? [prefs.occasion] : []),
            ].map((id) => (
              <span
                key={id}
                className="px-4 py-2 rounded-full bg-deep-teal text-pure-white text-label-sm"
              >
                {t(labels[id])}
              </span>
            ))}
          </div>
        );
      if (slot === "recommendation-extras")
        return (
          <section className="grid grid-cols-12 gap-6">
            {ranked.slice(1, 3).map(({ product: p }) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigate("details", p.id)}
                className="col-span-6 rounded-3xl border border-gold/40 bg-white p-6 flex items-center gap-5 text-right"
              >
                <img
                  src={p.image}
                  alt={t(p.name)}
                  className="w-32 h-32 rounded-2xl object-cover"
                />
                <div>
                  <span className="text-label-sm text-deep-teal">
                    {t("خيارات أخرى تناسبك")}
                  </span>
                  <h3 className="text-title-lg mt-2">{t(p.name)}</h3>
                  <p className="text-body-md text-cocoa mt-2">
                    {t(p.description)}
                  </p>
                </div>
              </button>
            ))}
          </section>
        );
      if (slot === "extra-catalog") {
        // Additional local products follow the original six editorial cards.
        const extra = products.filter(
          (p) =>
            ![
              "box",
              "layers",
              "pistachio",
              "lotus",
              "nuts",
              "seasonal",
            ].includes(p.id) &&
            (category === "all" || p.category === category),
        );
        return extra.length ? (
          <section className="grid grid-cols-3 gap-6">
            {extra.map((p) => (
              <button
                key={p.id}
                type="button"
                className="bg-white border border-gold/40 rounded-3xl p-5 text-right"
                onClick={() => navigate("details", p.id)}
              >
                <img
                  className="h-44 w-full rounded-2xl object-cover"
                  src={p.image}
                  alt={t(p.name)}
                />
                <h2 className="text-title-lg mt-4">{t(p.name)}</h2>
                <p className="text-body-md text-cocoa mt-2">
                  {t(p.description)}
                </p>
                <span className="block mt-5 text-deep-teal">
                  {t("التفاصيل")}
                </span>
              </button>
            ))}
          </section>
        ) : null;
      }
      if (slot === "game-board")
        return (
          <section className="game-board" aria-label="SARD Match">
            {Array.from({ length: 16 }, (_, index) => {
              const face = game?.visible[index];
              const matched = game?.matched.includes(index);
              const knownFace = face || revealedFaces.current[index];
              const p = knownFace ? productById(knownFace) : null;
              return (
                <button
                  key={`${game?.id}-${index}`}
                  type="button"
                  data-card-index={index}
                  style={{ "--card-order": index } as CSSProperties}
                  disabled={
                    busy ||
                    !!resultTransition ||
                    game?.status !== "playing" ||
                    !!matched ||
                    !!face ||
                    remaining <= 0
                  }
                  onClick={() => void flipCard(index)}
                  aria-label={
                    face
                      ? t(p!.name)
                      : t("بطاقة مخفية") + " " + number(index + 1, lang)
                  }
                  className={
                    "game-tile " +
                    (matched ? "matched" : face ? "revealed" : "face-down")
                  }
                >
                  <span className="game-card-rotor" aria-hidden="true">
                    <span className="game-card-side game-card-back">
                      <img src="/images/c2bbff40b451.png" alt="" />
                    </span>
                    <span className="game-card-side game-card-front">
                      {p && (
                        <>
                          <img src={p.image} alt="" />
                          <span className="game-label">{t(p.name)}</span>
                        </>
                      )}
                      {matched && (
                        <span className="game-check">
                          <Icon name="check" />
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              );
            })}
          </section>
        );
      return null;
    },
  };
  const Component = screens[screen];
  return (
    <>
      <div
        ref={stageRef}
        className="kiosk-stage"
        inert={!!resultTransition}
        aria-hidden={resultTransition ? true : undefined}
        data-result={
          screen === "victory"
            ? "won"
            : screen === "game-over"
              ? "lost"
              : undefined
        }
        data-result-ready={!resultTransition}
        data-ending={
          screen === "game" ? (resultTransition ?? undefined) : undefined
        }
        data-urgent={
          screen === "game" &&
          game?.status === "playing" &&
          remaining > 0 &&
          remaining <= 10
        }
      >
        <Component ui={ui} />
        {screen === "victory" && !resultTransition && !reducedMotion && (
          <ResultConfetti />
        )}
      </div>
      {resultTransition && (
        <div
          ref={resultOverlayRef}
          className={"result-transition result-transition--" + resultTransition}
          role="status"
          aria-live="assertive"
          aria-atomic="true"
          tabIndex={-1}
          data-result-transition={resultTransition}
        >
          {resultTransition === "won" && <ResultConfetti burst />}
          <div className="result-transition__content">
            <div className="result-transition__emblem" aria-hidden="true">
              <span className="result-transition__ring" />
              <span className="result-transition__ring result-transition__ring--second" />
              <Icon
                name={
                  resultTransition === "won"
                    ? "emoji_events"
                    : "hourglass_bottom"
                }
              />
              {resultTransition === "won" && (
                <>
                  <span className="result-spark result-spark--one">
                    <Icon name="auto_awesome" />
                  </span>
                  <span className="result-spark result-spark--two">
                    <Icon name="auto_awesome" />
                  </span>
                </>
              )}
            </div>
            <p className="result-transition__eyebrow">{t("SARD Match")}</p>
            <p className="result-transition__title">
              {t(
                resultTransition === "won"
                  ? "مبروك! ربحت خصم ٢٠٪"
                  : "انتهى الوقت",
              )}
            </p>
            <p className="result-transition__subtitle">
              {t(
                resultTransition === "won"
                  ? "خلي حكايتك مع سارد أحلى"
                  : "كانت قريبة!",
              )}
            </p>
          </div>
        </div>
      )}
      {notice && (
        <div className="notice" role="alert">
          {t(notice)}
        </div>
      )}
      {modal === "cashier" && (
        <Modal title={t("جاهز للطلب")} onClose={() => setModal(null)}>
          <img
            src={productById(cashierProduct).image}
            alt={t(productById(cashierProduct).name)}
            className="w-full h-64 rounded-2xl object-cover mb-5"
          />
          <h3 className="text-title-lg">
            {t(productById(cashierProduct).name)}
          </h3>
          <p className="text-body-lg my-5">
            {t("أظهر هذا المنتج للكاشير ليجهّز طلبك.")}
          </p>
          <p className="text-body-md mb-5">
            {t("شاشة عرض فقط • جميع المشتريات تتم عند الكاشير")}
          </p>
          <button
            type="button"
            className="primary-button w-full"
            onClick={() => setModal(null)}
          >
            {t("إغلاق")}
          </button>
        </Modal>
      )}
      {(modal === "exit" || modal === "restart") && (
        <Modal
          title={t(modal === "exit" ? "هل تريد إنهاء اللعبة؟" : "إعادة اللعب")}
          onClose={() => setModal(null)}
        >
          <p className="text-body-lg mb-5">
            {t("ستبدأ الجولة الجديدة من الصفر.")}
          </p>
          <div className="flex gap-4">
            <button
              type="button"
              className="primary-button flex-1"
              onClick={() => {
                if (modal === "restart") void startGame();
                else {
                  epoch.current++;
                  setGame(null);
                  revealedFaces.current = {};
                  navigate("home");
                  clearRound();
                }
              }}
            >
              {t(modal === "exit" ? "نعم، خروج" : "إعادة اللعب")}
            </button>
            <button
              type="button"
              className="secondary-button flex-1"
              onClick={() => setModal(null)}
            >
              {t("متابعة")}
            </button>
          </div>
        </Modal>
      )}
      {idleCountdown !== null && (
        <Modal
          title={t("هل ما زلت معنا؟")}
          onClose={() => {
            lastActivity.current = Date.now();
            setIdleCountdown(null);
          }}
        >
          <p className="text-body-lg">
            {t("ستعود الشاشة إلى البداية لحماية بياناتك.")}
          </p>
          <p className="text-display-lg text-center my-6" aria-live="polite">
            {number(idleCountdown, lang)}
          </p>
          <button
            type="button"
            className="primary-button w-full"
            onClick={() => {
              lastActivity.current = Date.now();
              setIdleCountdown(null);
            }}
          >
            {t("أكمل التجربة")}
          </button>
        </Modal>
      )}
      {busy && screen === "claim" && (
        <div className="notice" role="status">
          {t("جاري الحفظ")}…
        </div>
      )}
    </>
  );
}
