import type { Metadata } from "next";
import { TextLink } from "@/components/TextLink";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "Сторінку не знайдено",
};

// Кореневих layout два, тому 404 для невідомої адреси сама бере оболонку сайту.
export default function GlobalNotFound() {
  return (
    <SiteLayout params={Promise.resolve({})}>
      <main className="flex flex-col gap-4">
        <h1 className="font-heading text-heading lg:text-display">Сторінку не знайдено</h1>
        <p>
          <TextLink href="/">На головну</TextLink>
        </p>
      </main>
    </SiteLayout>
  );
}
