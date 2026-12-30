import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { manrope, playfair } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Портфоліо",
  description: "Сайт-портфоліо UI/UX-дизайнерки",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="bg-canvas font-body text-body text-ink">
        <div className="px-4 pb-8 md:px-8">
          <div className="mx-auto flex max-w-page flex-col gap-8 lg:gap-section">
            <Header />
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
