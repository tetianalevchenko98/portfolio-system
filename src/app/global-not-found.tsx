import type { Metadata } from "next";
import { Motion } from "@/components/motion/Motion";
import { NotFoundMessage } from "@/components/sections/NotFoundMessage";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "Сторінку не знайдено",
};

// Кореневих layout два, тому 404 для невідомої адреси сама бере оболонку сайту.
export default function GlobalNotFound() {
  return (
    <SiteLayout params={Promise.resolve({})}>
      <Motion>
        <NotFoundMessage />
      </Motion>
    </SiteLayout>
  );
}
