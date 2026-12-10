import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
const thmanyah = localFont({
  src: [
    {
      path: "../public/fonts/thmanyahserifdisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/thmanyahserifdisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-thmanyah",
  display: "block",
  adjustFontFallback: false,
  fallback: [],
});
export const metadata: Metadata = {
  title: "سارد للشوكولاتة | SARD Kiosk",
  description:
    "كل قضمة بتحكي حكاية — اكتشف ذوقك، استعرض منتجات سارد، والعب SARD Match.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#063D42",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={thmanyah.variable}>
      <body>{children}</body>
    </html>
  );
}
