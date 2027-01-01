import type { Metadata } from "next";
import { Suspense } from "react";
import { Motion } from "@/components/motion/Motion";
import { PageTransition } from "@/components/motion/PageTransition";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { defaultOgImage } from "@/lib/seo";
import { manrope, playfair } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-system-psi-three.vercel.app"),
  title: "Портфоліо",
  description: "Сайт-портфоліо UI/UX-дизайнерки",
  // Без title і description: тоді og:title і og:description беруться з кожної сторінки.
  openGraph: { images: [defaultOgImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="bg-canvas font-body text-body text-ink">
        {/* Suspense: адреса кейсу під час збірки ще невідома. */}
        <Suspense>
          <PageTransition />
        </Suspense>
        <div className="px-4 pb-8 md:px-8">
          <div className="mx-auto flex max-w-page flex-col gap-8 lg:gap-section">
            <Suspense>
              <PreviewBanner />
            </Suspense>
            <Motion>
              <Header />
            </Motion>
            {children}
            <Motion>
              <Footer />
            </Motion>
          </div>
        </div>
      </body>
    </html>
  );
}
