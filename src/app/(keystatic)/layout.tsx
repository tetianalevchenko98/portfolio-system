import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Keystatic",
  robots: { index: false, follow: false },
};

// Окремий кореневий layout: адмінка без шапки, футера й стилів сайту.
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <Dynamic>{children}</Dynamic>
        </Suspense>
      </body>
    </html>
  );
}

// Адмінка читає адресу й поточний час, тому не пререндериться (cacheComponents).
async function Dynamic({ children }: { children: React.ReactNode }) {
  await connection();
  return children;
}
