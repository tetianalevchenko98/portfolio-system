import { FallingPage } from "@/components/motion/FallingPage";
import { Words } from "@/components/motion/Words";
import { TextLink } from "@/components/TextLink";

export function NotFoundMessage() {
  return (
    <main className="flex flex-col items-center gap-4 text-center">
      <FallingPage />
      <h1 data-hero="title" className="font-heading text-heading lg:text-display">
        <Words text="Сторінку не знайдено" />
      </h1>
      <p data-hero="text">
        <TextLink href="/">На головну</TextLink>
      </p>
    </main>
  );
}
