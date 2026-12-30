import { TextLink } from "@/components/TextLink";

export function NotFoundMessage() {
  return (
    <main className="flex flex-col gap-4">
      <h1 className="font-heading text-heading lg:text-display">Сторінку не знайдено</h1>
      <p>
        <TextLink href="/">На головну</TextLink>
      </p>
    </main>
  );
}
