import type { Metadata } from "next";
import { manrope, playfair } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Портфоліо",
  description: "Сайт-портфоліо UI/UX-дизайнерки",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="bg-canvas font-body text-body text-ink">{children}</body>
    </html>
  );
}
