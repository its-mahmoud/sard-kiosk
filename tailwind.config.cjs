const config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        turquoise: "#40BEC2",
        "turquoise-soft": "#E8F8F8",
        "deep-teal": "#075E63",
        "dark-teal": "#063D42",
        ivory: "#FFF8EF",
        "ivory-warm": "#F9EFE2",
        "pure-white": "#FFFFFF",
        gold: "#C9A35D",
        "gold-soft": "#F5ECD9",
        cocoa: "#48291D",
        pistachio: "#A9BA79",
        caramel: "#C68B4E",
        "seasonal-red": "#A62639",
        "light-primary": "#075E63",
        "light-on-primary": "#FFFFFF",
        "light-secondary": "#40BEC2",
        "light-on-secondary": "#063D42",
        "light-surface": "#FFF8EF",
        "light-on-surface": "#063D42",
        "light-surface-container": "#FFFFFF",
        "light-on-surface-container": "#063D42",
        "light-outline": "#C9A35D",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
        "3xl": "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "48px",
        "page-margin": "48px",
      },
      fontFamily: {
        display: ["var(--font-thmanyah)"],
        headline: ["var(--font-thmanyah)"],
        title: ["var(--font-thmanyah)"],
        body: ["var(--font-thmanyah)"],
        label: ["var(--font-thmanyah)"],
      },
      fontSize: {
        "display-lg": [
          "64px",
          { lineHeight: "74px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "40px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "headline-lg": [
          "48px",
          { lineHeight: "58px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "36px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "headline-md": [
          "36px",
          { lineHeight: "44px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "headline-md-mobile": [
          "24px",
          { lineHeight: "32px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "title-lg": [
          "24px",
          { lineHeight: "32px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "title-md": [
          "20px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "body-lg": [
          "20px",
          { lineHeight: "30px", letterSpacing: "0px", fontWeight: "500" },
        ],
        "body-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "500" },
        ],
        "label-lg": [
          "18px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "label-sm": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "700" },
        ],
      },
      transitionDuration: {
        "tap-feedback": "100ms",
        "surface-enter": "250ms",
      },
      transitionDelay: {
        "tap-feedback": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "tap-feedback": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
};
config.content = [
  "./app/**/*.{ts,tsx}",
  "./components/**/*.{ts,tsx}",
  "./lib/**/*.{ts,tsx}",
];
config.theme.extend.fontFamily.editorial = ["var(--font-thmanyah)"];
config.theme.extend.fontFamily.ui = ["var(--font-thmanyah)"];
module.exports = config;
